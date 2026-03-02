import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { useDB } from './db'
import * as schema from '../database/schema'

let _auth: ReturnType<typeof betterAuth>

export function useAuth() {
  if (_auth) return _auth

  const config = useRuntimeConfig()
  const db = useDB()

  // Build social providers only if credentials are configured
  const socialProviders: Record<string, any> = {}
  if (config.google?.clientId && config.google?.clientSecret) {
    socialProviders.google = {
      clientId: config.google.clientId,
      clientSecret: config.google.clientSecret,
    }
  }
  if (config.github?.clientId && config.github?.clientSecret) {
    socialProviders.github = {
      clientId: config.github.clientId,
      clientSecret: config.github.clientSecret,
    }
  }

  _auth = betterAuth({
    database: drizzleAdapter(db, {
      provider: 'sqlite',
      schema: {
        user: schema.users,
        session: schema.sessions,
        account: schema.accounts,
        verification: schema.verifications,
      },
    }),
    secret: config.authSecret,
    baseURL: process.env.BETTER_AUTH_URL || config.public.appUrl,
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: false, // Set to true in production with Resend configured
    },
    socialProviders,
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24, // 1 day
    },
    user: {
      additionalFields: {
        role: {
          type: 'string',
          defaultValue: 'user',
          input: false,
        },
        stripeCustomerId: {
          type: 'string',
          defaultValue: null,
          input: false,
        },
      },
    },
  })

  return _auth
}
