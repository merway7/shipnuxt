import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const session = await requireAuth(event)

  const db = useDB()
  const { users } = useTables()
  const stripe = useStripe()

  const [user] = await db.select().from(users).where(eq(users.id, session.user.id))
  const stripeCustomerId = user?.stripeCustomerId

  if (!stripeCustomerId) {
    throw createError({ statusCode: 400, statusMessage: 'No billing account found. Please subscribe first.' })
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: stripeCustomerId,
    return_url: `${config.public.appUrl}/dashboard/billing`,
  })

  return { url: portalSession.url }
})
