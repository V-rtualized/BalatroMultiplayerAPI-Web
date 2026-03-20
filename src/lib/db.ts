import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'
// Import the schema directly from the server package — single source of truth.
// Vite resolves this via the $server path alias (tsconfig) + server.fs.allow in vite.config.
import * as schema from '$server/db/schema'

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })

export const db = drizzle(pool, { schema })
export { schema }
