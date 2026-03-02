import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { randomUUID } from 'crypto'
import { hashPassword } from 'better-auth/crypto'
import * as schema from './schema'

const DB_PATH = process.env.DATABASE_URL?.replace('file:', '') || './db.sqlite'

async function seed() {
  console.log('🌱 Seeding database...\n')

  const sqlite = new Database(DB_PATH)
  sqlite.pragma('journal_mode = WAL')
  const db = drizzle(sqlite, { schema })

  // Create tables if they don't exist
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      email_verified INTEGER NOT NULL DEFAULT 0,
      image TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      stripe_customer_id TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token TEXT NOT NULL UNIQUE,
      expires_at INTEGER NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      account_id TEXT NOT NULL,
      provider_id TEXT NOT NULL,
      access_token TEXT,
      refresh_token TEXT,
      access_token_expires_at INTEGER,
      refresh_token_expires_at INTEGER,
      scope TEXT,
      id_token TEXT,
      password TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS verifications (
      id TEXT PRIMARY KEY,
      identifier TEXT NOT NULL,
      value TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS subscriptions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      stripe_subscription_id TEXT NOT NULL UNIQUE,
      stripe_price_id TEXT NOT NULL,
      plan TEXT NOT NULL DEFAULT 'free',
      status TEXT NOT NULL,
      current_period_start INTEGER NOT NULL,
      current_period_end INTEGER NOT NULL,
      cancel_at_period_end INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
  `)

  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const periodEnd = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)

  // Hash password for demo accounts
  const hashedPassword = await hashPassword('password123')

  // Demo users
  const adminId = randomUUID()
  const proUserId = randomUUID()
  const freeUserId = randomUUID()
  const businessUserId = randomUUID()

  const users = [
    {
      id: adminId,
      name: 'Admin User',
      email: 'admin@demo.com',
      emailVerified: true,
      role: 'admin' as const,
      stripeCustomerId: 'cus_demo_admin',
      createdAt: thirtyDaysAgo,
      updatedAt: now,
    },
    {
      id: proUserId,
      name: 'Jane Smith',
      email: 'jane@demo.com',
      emailVerified: true,
      role: 'user' as const,
      stripeCustomerId: 'cus_demo_pro',
      createdAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000),
      updatedAt: now,
    },
    {
      id: businessUserId,
      name: 'Bob Wilson',
      email: 'bob@demo.com',
      emailVerified: true,
      role: 'user' as const,
      stripeCustomerId: 'cus_demo_business',
      createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: now,
    },
    {
      id: freeUserId,
      name: 'Alice Johnson',
      email: 'alice@demo.com',
      emailVerified: true,
      role: 'user' as const,
      stripeCustomerId: null,
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: now,
    },
  ]

  for (const user of users) {
    db.insert(schema.users).values(user).onConflictDoNothing().run()
    // Create credential account for each user
    db.insert(schema.accounts).values({
      id: randomUUID(),
      userId: user.id,
      accountId: user.id,
      providerId: 'credential',
      password: hashedPassword,
      createdAt: user.createdAt,
      updatedAt: now,
    }).onConflictDoNothing().run()
  }

  console.log(`✅ Created ${users.length} demo users`)

  // Demo subscriptions
  const subs = [
    {
      id: randomUUID(),
      userId: proUserId,
      stripeSubscriptionId: 'sub_demo_pro',
      stripePriceId: process.env.STRIPE_PRICE_ID_PRO || 'price_pro_placeholder',
      plan: 'pro' as const,
      status: 'active' as const,
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: randomUUID(),
      userId: businessUserId,
      stripeSubscriptionId: 'sub_demo_business',
      stripePriceId: process.env.STRIPE_PRICE_ID_BUSINESS || 'price_business_placeholder',
      plan: 'business' as const,
      status: 'active' as const,
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
      cancelAtPeriodEnd: false,
      createdAt: now,
      updatedAt: now,
    },
  ]

  for (const sub of subs) {
    db.insert(schema.subscriptions).values(sub).onConflictDoNothing().run()
  }

  console.log(`✅ Created ${subs.length} demo subscriptions`)

  console.log('\n🎉 Seed complete!\n')
  console.log('Demo accounts:')
  console.log('  admin@demo.com / password123  (admin)')
  console.log('  jane@demo.com  / password123  (pro subscriber)')
  console.log('  bob@demo.com   / password123  (business subscriber)')
  console.log('  alice@demo.com / password123  (free user)')

  sqlite.close()
}

seed().catch(console.error)
