import Stripe from 'stripe'

let _stripe: Stripe

export function useStripe() {
  if (_stripe) return _stripe

  const config = useRuntimeConfig()

  _stripe = new Stripe(config.stripe.secretKey, {
    apiVersion: '2025-01-27.acacia',
  })

  return _stripe
}
