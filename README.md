# Sergio Rodrigues — Portfólio

Portfólio profissional full stack: front-end em **React + TypeScript + Vite** e API em **Node.js + Express + TypeScript** com **PostgreSQL**.

## Arquitetura

```
portfolio-sergio-rodrigues/
├── docker-compose.yml          # PostgreSQL 16 (aplica database/schema.sql na criação)
├── database/schema.sql         # tabela contact_messages com restrições e índices
├── backend/src/
│   ├── config/env.ts           # variáveis de ambiente validadas com Zod
│   ├── db/                     # pool do pg + script de migração
│   ├── repositories/           # acesso a dados (PostgreSQL ou memória, se sem DATABASE_URL)
│   ├── services/
│   │   ├── contactService.ts   # validação e gravação das mensagens de contato
│   │   └── githubService.ts    # API do GitHub com cache de 10 min e stale-if-error
│   ├── middleware/             # tratamento centralizado de erros
│   ├── routes/                 # /api/health, /api/github/repos, /api/contact
│   ├── app.ts                  # Helmet + CSP, CORS, rate limit, static em produção
│   └── server.ts               # bootstrap e encerramento gracioso
└── frontend/src/
    ├── data/profile.ts         # TODO o conteúdo editável (textos, stack, projetos)
    ├── components/             # Header, Hero, About, Stack, Projects, Workflow, Contact, Footer
    ├── hooks/                  # tema, animação ao rolar, seção ativa, repositórios
    ├── lib/api.ts              # cliente HTTP tipado
    └── styles/global.css       # design system em CSS puro (tokens, tema claro/escuro)
```

### Decisões

- **Conteúdo separado do código**: para atualizar o portfólio, edite apenas `frontend/src/data/profile.ts`.
- **Dados vivos do GitHub**: linguagens, estrelas e data de atualização vêm do back-end, que faz cache para não estourar o limite da API pública. Se a API cair, os cards continuam com os dados estáticos.
- **Contato resiliente**: validação no cliente e no servidor (Zod), honeypot anti-robô, limite de 5 mensagens a cada 15 min por IP e IP gravado só como hash. Se o servidor estiver fora do ar, o formulário oferece envio pelo aplicativo de e-mail.
- **Funciona sem banco**: sem `DATABASE_URL`, as mensagens ficam em memória e o desenvolvimento não depende de Docker.
- **Acessibilidade**: HTML semântico, link "pular para o conteúdo", foco visível, `aria-live` no formulário e respeito a `prefers-reduced-motion`.

## Como rodar

Requisitos: Node.js 20+ e (opcional) Docker.

```bash
npm install
cp backend/.env.example backend/.env

# opcional: sobe o PostgreSQL e cria a tabela
npm run db:up

npm run dev
```

- Front-end: http://localhost:5173
- API: http://localhost:3333/api/health

## Produção

```bash
npm run build
NODE_ENV=production npm start
```

Em produção o Express serve o build do front-end, então tudo roda em um único serviço (Render, Railway, Fly.io, VPS). Configure `DATABASE_URL`, `CORS_ORIGIN`, `IP_HASH_SALT` e, se quiser, `GITHUB_TOKEN`. A tabela é criada automaticamente na inicialização quando `DATABASE_URL` está definida.

### Deploy gratuito (Render + Neon)

1. Crie um banco no [Neon](https://neon.tech) e copie a connection string.
2. No [Render](https://render.com): **New → Blueprint**, escolha este repositório. O `render.yaml` já define build, start e health check.
3. Cole a connection string em `DATABASE_URL` e confirme. Cada `git push` na `main` gera um novo deploy.

No plano gratuito o serviço "dorme" após 15 min sem acesso; a primeira visita depois disso leva cerca de 1 minuto.

## Endpoints

| Método | Rota                | Descrição                                        |
| ------ | ------------------- | ------------------------------------------------ |
| GET    | `/api/health`       | Status da API e do banco                         |
| GET    | `/api/github/repos` | Repositórios públicos com linguagens (cache 10m) |
| POST   | `/api/contact`      | Grava mensagem de contato (rate limit 5/15min)   |

## Contato

- E-mail: dev.techrodrigues@outlook.com
- GitHub: https://github.com/sergioaugusto360
