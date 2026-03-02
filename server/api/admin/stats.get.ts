import { eq, count, gte } from 'drizzle-orm'
import { users, subscriptions } from '~~/server/database/schema'
import type { AdminStats } from '~~/shared/types'

export default defineEventHandler(async (event): Promise<AdminStats> => {
  const session = await requireAuth(event)

  if (session.user.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  const config = useRuntimeConfig()
  const db = useDB()

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const [totalUsersResult] = await db
    .select({ count: count() })
    .from(users)

  const [activeSubsResult] = await db
    .select({ count: count() })
    .from(subscriptions)
    .where(eq(subscriptions.status, 'active'))

  // Calculate MRR from active subscriptions by matching price IDs to plan amounts
  const activeRows = await db
    .select({ stripePriceId: subscriptions.stripePriceId })
    .from(subscriptions)
    .where(eq(subscriptions.status, 'active'))

  const proPriceId = config.stripe?.priceIdPro || ''
  const businessPriceId = config.stripe?.priceIdBusiness || ''

  const mrr = activeRows.reduce((total, row) => {
    if (row.stripePriceId === businessPriceId) return total + 49
    if (row.stripePriceId === proPriceId) return total + 19
    return total
  }, 0)

  const [newUsersResult] = await db
    .select({ count: count() })
    .from(users)
    .where(gte(users.createdAt, startOfMonth))

  return {
    totalUsers: totalUsersResult.count,
    activeSubscriptions: activeSubsResult.count,
    mrr,
    newUsersThisMonth: newUsersResult.count,
  }
})
