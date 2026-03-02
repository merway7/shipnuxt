import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const session = await requireAuth(event)
  const { priceId } = await readBody<{ priceId: string }>(event)

  if (!priceId) {
    throw createError({ statusCode: 400, statusMessage: 'Price ID is required' })
  }

  const stripe = useStripe()
  const db = useDB()
  const { users } = useTables()

  // Resolve actual Stripe price ID from plan name
  const stripePriceId = priceId === 'pro'
    ? config.stripe.priceIdPro
    : priceId === 'business'
      ? config.stripe.priceIdBusiness
      : null

  if (!stripePriceId) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid plan' })
  }

  // Get or create Stripe customer
  const [user] = await db.select().from(users).where(eq(users.id, session.user.id))
  let stripeCustomerId = user?.stripeCustomerId

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: session.user.email,
      name: session.user.name || undefined,
      metadata: { userId: session.user.id },
    })
    stripeCustomerId = customer.id
    await db.update(users).set({ stripeCustomerId }).where(eq(users.id, session.user.id))
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: stripeCustomerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: stripePriceId, quantity: 1 }],
    success_url: `${config.public.appUrl}/dashboard/billing?success=true`,
    cancel_url: `${config.public.appUrl}/dashboard/billing?canceled=true`,
    metadata: { userId: session.user.id },
  })

  return { url: checkoutSession.url }
})
