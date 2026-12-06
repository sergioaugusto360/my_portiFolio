-- Mensagens enviadas pelo formulário de contato do portfólio.
CREATE TABLE IF NOT EXISTS contact_messages (
  id          BIGSERIAL PRIMARY KEY,
  name        VARCHAR(120)  NOT NULL,
  email       VARCHAR(254)  NOT NULL,
  subject     VARCHAR(160)  NOT NULL,
  message     TEXT          NOT NULL CHECK (char_length(message) BETWEEN 10 AND 5000),
  ip_hash     CHAR(64),
  user_agent  VARCHAR(300),
  status      VARCHAR(20)   NOT NULL DEFAULT 'novo'
              CHECK (status IN ('novo', 'lido', 'respondido', 'arquivado')),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status
  ON contact_messages (status);
