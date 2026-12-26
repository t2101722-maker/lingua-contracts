import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

type Sql = NeonQueryFunction<false, false>;

let sqlClient: Sql | null = null;

export function dbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DB_NOT_CONFIGURED");
  if (!sqlClient) sqlClient = neon(url);
  return sqlClient;
}

let schemaPromise: Promise<void> | null = null;

/** Creates tables on first use. Safe to call on every request. */
export function ensureSchema(): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = createSchema().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  return schemaPromise;
}

async function createSchema(): Promise<void> {
  const sql = getDb();

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email text UNIQUE NOT NULL,
      password_hash text,
      plan text NOT NULL DEFAULT 'free',
      contracts_created integer NOT NULL DEFAULT 0,
      invoices_created integer NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  // Lifetime counters for the Free plan limit: deleting a record does not free a place.
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS contracts_created integer NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS invoices_created integer NOT NULL DEFAULT 0`;
  // OAuth accounts have no password, so the column must allow NULL.
  await sql`ALTER TABLE users ALTER COLUMN password_hash DROP NOT NULL`;
  // Linked sign-in providers: Google, GitHub, Yandex.
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id text`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS github_id text`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS yandex_id text`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS name text`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url text`;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS users_google_idx ON users (google_id) WHERE google_id IS NOT NULL`;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS users_github_idx ON users (github_id) WHERE github_id IS NOT NULL`;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS users_yandex_idx ON users (yandex_id) WHERE yandex_id IS NOT NULL`;

  await sql`
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash text PRIMARY KEY,
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at timestamptz NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions (user_id)`;

  await sql`
    CREATE TABLE IF NOT EXISTS contracts (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      number text NOT NULL,
      locale text NOT NULL,
      client_name text NOT NULL,
      service text NOT NULL,
      amount text NOT NULL,
      currency text NOT NULL,
      data jsonb NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS contracts_user_idx ON contracts (user_id, created_at DESC)`;

  await sql`
    CREATE TABLE IF NOT EXISTS invoices (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      number text NOT NULL,
      locale text NOT NULL,
      client_name text NOT NULL,
      currency text NOT NULL,
      total numeric(14,2) NOT NULL DEFAULT 0,
      status text NOT NULL DEFAULT 'draft',
      issue_date date NOT NULL,
      due_date date NOT NULL,
      data jsonb NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS invoices_user_idx ON invoices (user_id, created_at DESC)`;

  await sql`
    CREATE TABLE IF NOT EXISTS pro_requests (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email text NOT NULL,
      locale text NOT NULL DEFAULT 'ru',
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  // One-time OAuth states. Removed as soon as the callback uses them.
  await sql`
    CREATE TABLE IF NOT EXISTS oauth_states (
      state text PRIMARY KEY,
      provider text NOT NULL,
      verifier text NOT NULL DEFAULT '',
      locale text NOT NULL DEFAULT 'ru',
      expires_at timestamptz NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  // Shared attempt counters (login, register, password change, Pro requests).
  await sql`
    CREATE TABLE IF NOT EXISTS rate_limits (
      key text PRIMARY KEY,
      count integer NOT NULL,
      reset_at timestamptz NOT NULL
    )
  `;
}
