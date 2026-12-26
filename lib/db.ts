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
      password_hash text NOT NULL,
      plan text NOT NULL DEFAULT 'free',
      contracts_created integer NOT NULL DEFAULT 0,
      invoices_created integer NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  // Lifetime counters for the Free plan limit: deleting a record does not free a place.
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS contracts_created integer NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS invoices_created integer NOT NULL DEFAULT 0`;

  await sql`
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash text PRIMARY KEY,
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at timestamptz NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;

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
}
