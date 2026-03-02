import { eq, like, or, count, desc } from 'drizzle-orm'
import { users, subscriptions } from '~~/server/database/schema'
import type { PaginatedResponse, UserWithSubscription } from '~~/shared/types'

export default defineEventHandler(async (event): Promise<PaginatedResponse<UserWithSubscription>> => {
  const session = await requireAuth(event)

  if (session.user.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  const query = getQuery(event)
  const page = Math.max(1, Number(query.page) || 1)
  const perPage = Math.min(100, Math.max(1, Number(query.perPage) || 20))
  const search = (query.search as string)?.trim() || ''

  const db = useDB()
  const offset = (page - 1) * perPage

  const conditions = search
    ? or(
        like(users.name, `%${search}%`),
        like(users.email, `%${search}%`)
      )
    : undefined

  const [totalResult] = await db
    .select({ count: count() })
    .from(users)
    .where(conditions)

  const rows = await db
    .select()
    .from(users)
    .leftJoin(subscriptions, eq(users.id, subscriptions.userId))
    .where(conditions)
    .orderBy(desc(users.createdAt))
    .limit(perPage)
    .offset(offset)

  const data: UserWithSubscription[] = rows.map((row) => ({
    ...row.users,
    subscription: row.subscriptions || null,
  }))

  return {
    data,
    total: totalResult.count,
    page,
    perPage,
  }
})
