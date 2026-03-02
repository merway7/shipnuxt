import { drizzle as drizzleSqlite } from 'drizzle-orm/better-sqlite3'
import { drizzle as drizzleLibsql } from 'drizzle-orm/libsql'
import Database from 'better-sqlite3'
import { createClient } from '@libsql/client'
import * as schema from '../database/schema'

let _db: ReturnType<typeof drizzleSqlite> | ReturnType<typeof drizzleLibsql>

export function useDB() {
  if (_db) return _db

  const config = useRuntimeConfig()
  const url = config.databaseUrl || 'file:./db.sqlite'

  if (import.meta.dev) {
    const sqlite = new Database(url.replace('file:', ''))
    sqlite.pragma('journal_mode = WAL')
    _db = drizzleSqlite(sqlite, { schema })
  } else {
    const client = createClient({ url })
    _db = drizzleLibsql(client, { schema })
  }

  return _db
}
