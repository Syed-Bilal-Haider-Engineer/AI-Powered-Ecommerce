import { pool } from '../db/database.js';
import { AppError, NotFoundException } from '../utils/app-error.js';
import { HTTPSTATUS } from '../config/http.config.js';
import { ErrorCodeEnum } from '../enums/error-code.enum.js';
import { COPILOT_SCHEMA_SQL } from './copilot.schema.js';
import type {
  CartActionName,
  CartActionStatus,
  CopilotMessageDto,
  PendingCartAction,
  ProductCard,
} from './copilot.types.js';

type SessionRow = {
  id: string;
  user_id: number | null;
};

type MessageRow = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products: ProductCard[] | null;
  pending_action: PendingCartAction | null;
  created_at: Date | string;
};

export type StoredCartAction = {
  id: string;
  session_id: string;
  user_id: number | null;
  action: CartActionName;
  product_id: number | null;
  quantity: number;
  status: CartActionStatus;
};

let schemaReady: Promise<void> | null = null;

export const ensureCopilotSchema = () => {
  if (!schemaReady) {
    schemaReady = pool.query(COPILOT_SCHEMA_SQL).then(() => undefined).catch((error: unknown) => {
      schemaReady = null;
      throw error;
    });
  }

  return schemaReady;
};

const toEpoch = (value: Date | string) =>
  value instanceof Date ? value.getTime() : new Date(value).getTime();

const toMessage = (row: MessageRow): CopilotMessageDto => ({
  id: row.id,
  role: row.role,
  content: row.content,
  createdAt: toEpoch(row.created_at),
  products: Array.isArray(row.products) ? row.products : [],
  pendingAction: row.pending_action ?? null,
});

export const createSession = async (userId: number | null) => {
  const id = crypto.randomUUID();
  await pool.query(
    `INSERT INTO copilot_sessions (id, user_id) VALUES ($1, $2)`,
    [id, userId],
  );
  return id;
};

const findSession = async (sessionId: string) => {
  const result = await pool.query<SessionRow>(
    `SELECT id, user_id FROM copilot_sessions WHERE id = $1`,
    [sessionId],
  );
  return result.rows[0] ?? null;
};

export const openSession = async (sessionId: string | undefined, userId: number | null) => {
  if (!sessionId) {
    return createSession(userId);
  }

  const session = await findSession(sessionId);
  if (!session) {
    throw new NotFoundException('Conversation not found');
  }

  if (session.user_id !== null && session.user_id !== userId) {
    throw new AppError(
      'This conversation belongs to another account.',
      HTTPSTATUS.FORBIDDEN,
      ErrorCodeEnum.ACCESS_UNAUTHORIZED,
    );
  }

  if (session.user_id === null && userId !== null) {
    await pool.query(
      `UPDATE copilot_sessions
       SET user_id = $2, updated_at = NOW()
       WHERE id = $1 AND user_id IS NULL`,
      [sessionId, userId],
    );
  }

  return session.id;
};

export const listMessages = async (sessionId: string, limit = 12) => {
  const result = await pool.query<MessageRow>(
    `SELECT id, role, content, products, pending_action, created_at
     FROM copilot_messages
     WHERE session_id = $1
     ORDER BY created_at DESC
     LIMIT $2`,
    [sessionId, limit],
  );

  return result.rows.reverse().map(toMessage);
};

export const insertMessage = async (input: {
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  products?: ProductCard[];
  pendingAction?: PendingCartAction | null;
}) => {
  const id = crypto.randomUUID();
  const result = await pool.query<MessageRow>(
    `INSERT INTO copilot_messages (id, session_id, role, content, products, pending_action)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb)
     RETURNING id, role, content, products, pending_action, created_at`,
    [
      id,
      input.sessionId,
      input.role,
      input.content,
      JSON.stringify(input.products ?? []),
      input.pendingAction ? JSON.stringify(input.pendingAction) : null,
    ],
  );

  await pool.query(
    `UPDATE copilot_sessions SET updated_at = NOW() WHERE id = $1`,
    [input.sessionId],
  );

  const row = result.rows[0];
  if (!row) {
    throw new AppError('Conversation could not be saved.', HTTPSTATUS.INTERNAL_SERVER_ERROR);
  }

  return toMessage(row);
};

export const findPendingAction = async (sessionId: string) => {
  const result = await pool.query<{ id: string }>(
    `SELECT id
     FROM copilot_actions
     WHERE session_id = $1 AND status = 'pending'
     ORDER BY created_at DESC
     LIMIT 1`,
    [sessionId],
  );

  return result.rows[0]?.id ?? null;
};

export const insertCartAction = async (input: {
  sessionId: string;
  userId: number | null;
  action: PendingCartAction;
  productId: number | null;
}) => {
  await pool.query(
    `INSERT INTO copilot_actions (
       id, session_id, user_id, action, product_id, quantity, status, snapshot
     )
     VALUES ($1, $2, $3, $4, $5, $6, 'pending', $7::jsonb)`,
    [
      input.action.id,
      input.sessionId,
      input.userId,
      input.action.action,
      input.productId,
      input.action.qty,
      JSON.stringify(input.action),
    ],
  );
};

export const getCartAction = async (actionId: string, sessionId: string) => {
  const result = await pool.query<StoredCartAction>(
    `SELECT id, session_id, user_id, action, product_id, quantity, status
     FROM copilot_actions
     WHERE id = $1 AND session_id = $2`,
    [actionId, sessionId],
  );

  return result.rows[0] ?? null;
};

export const resolveCartAction = async (
  actionId: string,
  sessionId: string,
  status: Exclude<CartActionStatus, 'pending'>,
) => {
  const result = await pool.query<StoredCartAction>(
    `UPDATE copilot_actions
     SET status = $3, resolved_at = NOW()
     WHERE id = $1 AND session_id = $2 AND status = 'pending'
     RETURNING id, session_id, user_id, action, product_id, quantity, status`,
    [actionId, sessionId, status],
  );

  const row = result.rows[0];
  if (!row) return null;

  await pool.query(
    `UPDATE copilot_messages
     SET pending_action = jsonb_set(pending_action, '{status}', to_jsonb($3::text), false)
     WHERE session_id = $1
       AND pending_action->>'id' = $2`,
    [sessionId, actionId, status],
  );

  return row;
};
