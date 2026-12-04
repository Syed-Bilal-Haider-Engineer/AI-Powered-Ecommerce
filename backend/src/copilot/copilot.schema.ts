export const COPILOT_SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS copilot_sessions (
    id UUID PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS copilot_messages (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL REFERENCES copilot_sessions(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content TEXT NOT NULL,
    products JSONB NOT NULL DEFAULT '[]'::jsonb,
    pending_action JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  CREATE INDEX IF NOT EXISTS idx_copilot_messages_session
    ON copilot_messages (session_id, created_at);

  CREATE TABLE IF NOT EXISTS copilot_actions (
    id UUID PRIMARY KEY,
    session_id UUID NOT NULL REFERENCES copilot_sessions(id) ON DELETE CASCADE,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL CHECK (action IN ('add', 'update', 'remove', 'clear')),
    product_id INT REFERENCES products(id) ON DELETE SET NULL,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0 AND quantity <= 99),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    resolved_at TIMESTAMPTZ,
    CHECK (
      (action = 'clear' AND product_id IS NULL)
      OR (action <> 'clear' AND product_id IS NOT NULL)
    )
  );

  CREATE INDEX IF NOT EXISTS idx_copilot_actions_session
    ON copilot_actions (session_id, status, created_at);
`;
