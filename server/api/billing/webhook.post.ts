import type Stripe from 'stripe'
import { eq } from 'drizzle-orm'
import { randomUUID } from 'uncrypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const stripe = useStripe()

  const rawBody = await readRawBody(event)
  const signature = getHeader(event, 'stripe-signature')

  if (!rawBody || !signature) {
    throw createError({ statusCode: 400, statusMessage: 'Missing body or signature' })
  }

  let stripeEvent: Stripe.Event

  try {
    stripeEvent = stripe.webhooks.constructEvent(rawBody, signature, config.stripe.webhookSecret)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    throw createError({ statusCode: 400, statusMessage: 'Invalid webhook signature' })
  }

  const db = useDB()
  const { subscriptions, users } = useTables()

  switch (stripeEvent.type) {
    case 'checkout.session.completed': {
      const session = stripeEvent.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.userId
      const subscriptionId = session.subscription as string

      if (userId && subscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(subscriptionId)
        const priceId = subscription.items.data[0]?.price.id
        const plan = getPlanFromPriceId(config, priceId)

        await db.insert(subscriptions).values({
          id: randomUUID(),
          userId,
          stripeSubscriptionId: subscriptionId,
          stripePriceId: priceId,
          plan,
          status: subscription.status,
          currentPeriodStart: new Date(subscription.current_period_start * 1000),
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
        }).onConflictDoUpdate({
          target: subscriptions.stripeSubscriptionId,
          set: {
            stripePriceId: priceId,
            plan,
            status: subscription.status,
            currentPeriodStart: new Date(subscription.current_period_start * 1000),
            currentPeriodEnd: new Date(subscription.current_period_end * 1000),
            cancelAtPeriodEnd: subscription.cancel_at_period_end,
            updatedAt: new Date(),
          },
        })
      }
      break
    }

    case 'customer.subscription.updated': {
      const subscription = stripeEvent.data.object as Stripe.Subscription
      const priceId = subscription.items.data[0]?.price.id

      await db.update(subscriptions)
        .set({
          stripePriceId: priceId,
          plan: getPlanFromPriceId(config, priceId),
          status: subscription.status,
          currentPeriodStart: new Date(subscription.current_period_start * 1000),
          currentPeriodEnd: new Date(subscription.current_period_end * 1000),
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.stripeSubscriptionId, subscription.id))
      break
    }

    case 'customer.subscription.deleted': {
      const subscription = stripeEvent.data.object as Stripe.Subscription

      await db.update(subscriptions)
        .set({
          status: 'canceled',
          cancelAtPeriodEnd: false,
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.stripeSubscriptionId, subscription.id))
      break
    }
  }

  return { received: true }
})

function getPlanFromPriceId(config: ReturnType<typeof useRuntimeConfig>, priceId: string): string {
  if (priceId === config.stripe.priceIdPro) return 'pro'
  if (priceId === config.stripe.priceIdBusiness) return 'business'
  return 'free'
}
