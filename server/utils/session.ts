import type { H3Event } from 'h3'

interface AuthSession {
  user: {
    id: string
    name: string
    email: string
    role: string
    stripeCustomerId?: string | null
  }
}

export async function requireAuth(event: H3Event): Promise<AuthSession> {
  const auth = useAuth()
  const session = await auth.api.getSession({ headers: event.headers })

  if (!session?.user) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  return session as AuthSession
}
