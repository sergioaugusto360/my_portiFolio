/**
 * Todo o conteúdo editável do portfólio fica aqui.
 * Para atualizar textos, projetos ou contatos, altere apenas este arquivo.
 */

export const profile = {
  name: 'Sergio Rodrigues',
  role: 'Desenvolvedor Full Stack',
  yearsOfExperience: 5,
  location: 'Resende, RJ · Remoto',
  email: 'dev.techrodrigues@outlook.com',
  github: 'https://github.com/sergioaugusto360',
  githubUser: 'sergioaugusto360',
  headline: 'Construo aplicações web completas, da interface ao banco de dados.',
  summary:
    'Há 5 anos desenvolvo sistemas web com foco em front-end de alto nível e back-end confiável. ' +
    'Trabalho com React e Vue no front, Node.js e Express no servidor, e PostgreSQL ou MySQL nos dados, ' +
    'sempre com TypeScript para manter o código previsível conforme o projeto cresce.',
} as const;

export const about = [
  'Gosto de software que resolve problemas de negócio de verdade: controle financeiro, agenda, cadastro, relatórios. Nesses sistemas, uma interface clara economiza horas do usuário, e uma regra errada no servidor custa dinheiro.',
  'No front-end, cuido de componentização, estado, acessibilidade e desempenho. No back-end, desenho APIs REST com validação de entrada, autenticação, controle de acesso por perfil e consultas SQL bem indexadas.',
  'Atuo como freelancer, conduzindo o projeto de ponta a ponta: levantamento de requisitos, modelagem do banco, implementação, deploy e manutenção.',
];

export type StackGroup = {
  title: string;
  description: string;
  items: { name: string; level: 'avançado' | 'sólido' }[];
};

export const stack: StackGroup[] = [
  {
    title: 'Front-end',
    description: 'Interfaces rápidas, acessíveis e fáceis de manter.',
    items: [
      { name: 'HTML5', level: 'avançado' },
      { name: 'CSS3', level: 'avançado' },
      { name: 'JavaScript', level: 'avançado' },
      { name: 'TypeScript', level: 'avançado' },
      { name: 'React', level: 'avançado' },
      { name: 'Vue', level: 'sólido' },
      { name: 'Vite', level: 'avançado' },
    ],
  },
  {
    title: 'Back-end',
    description: 'APIs seguras, validadas e com regras de negócio testáveis.',
    items: [
      { name: 'Node.js', level: 'avançado' },
      { name: 'Express', level: 'avançado' },
      { name: 'REST APIs', level: 'avançado' },
      { name: 'JWT / RBAC', level: 'sólido' },
      { name: 'Zod', level: 'sólido' },
    ],
  },
  {
    title: 'Banco de dados',
    description: 'Modelagem relacional, integridade e consultas eficientes.',
    items: [
      { name: 'PostgreSQL', level: 'avançado' },
      { name: 'MySQL', level: 'sólido' },
      { name: 'SQL', level: 'avançado' },
      { name: 'Docker', level: 'sólido' },
    ],
  },
];

export type Project = {
  repo: string;
  title: string;
  tagline: string;
  status: 'Concluído' | 'Em desenvolvimento';
  description: string;
  highlights: string[];
  tech: string[];
  url: string;
};

export const projects: Project[] = [
  {
    repo: 'finances',
    title: 'Finanças — Gestão Financeira e Contábil',
    tagline: 'Sistema web full stack para finanças empresariais',
    status: 'Concluído',
    description:
      'Controle de receitas, despesas, fluxo de caixa, contas a pagar e receber, DRE, balanço patrimonial e indicadores financeiros. Todo fato financeiro gera um lançamento de partidas dobradas, e os relatórios saem direto desses lançamentos.',
    highlights: [
      'Motor contábil de partidas dobradas com estorno; nenhum lançamento é apagado',
      'DRE completa até o lucro líquido, balanço com conferência Ativo = Passivo + PL e DFC pelo método direto',
      'Indicadores de liquidez, endividamento, margens, ROE/ROA e orçado × realizado',
      'Segurança: JWT, bcrypt, bloqueio após falhas de login, rate limiting, RBAC e trilha de auditoria',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Recharts', 'Node.js', 'Express', 'Zod', 'PostgreSQL 16', 'Docker'],
    url: 'https://github.com/sergioaugusto360/finances',
  },
  {
    repo: 'Barberpro',
    title: 'BarberPro',
    tagline: 'Agendamento e gestão para barbearias',
    status: 'Em desenvolvimento',
    description:
      'Sistema para gerenciar clientes, barbeiros e agendamentos de uma barbearia. O front-end está funcional com persistência local; a próxima etapa é a API e o banco de dados.',
    highlights: [
      'Dashboard com navegação lateral entre agendamentos, clientes e barbeiros',
      'CRUD completo, com bloqueio de exclusão quando há agendamento ativo',
      'Verificação de conflito de horário e ordenação por data e hora',
      'Próximos passos: API em Node.js + Express e persistência em PostgreSQL',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'CSS'],
    url: 'https://github.com/sergioaugusto360/Barberpro',
  },
];

export const workflow = [
  {
    step: '01',
    title: 'Entender o problema',
    text: 'Levanto requisitos com quem usa o sistema e transformo em regras de negócio claras antes de escrever código.',
  },
  {
    step: '02',
    title: 'Modelar dados e API',
    text: 'Desenho o banco relacional com restrições de integridade e defino contratos de API validados nas duas pontas.',
  },
  {
    step: '03',
    title: 'Construir a interface',
    text: 'Componentes reutilizáveis, estados de carregamento e erro tratados, responsivo e acessível por teclado.',
  },
  {
    step: '04',
    title: 'Entregar e manter',
    text: 'Deploy com variáveis de ambiente, logs e documentação para que o sistema continue simples de evoluir.',
  },
];
