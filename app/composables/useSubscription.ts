interface Subscription {
  id: string
  plan: 'free' | 'pro' | 'business'
  status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
}

export function useSubscription() {
  const subscription = useState<Subscription | null>('subscription', () => null)
  const isLoading = ref(false)

  const plan = computed(() => subscription.value?.plan ?? 'free')
  const isSubscribed = computed(() => subscription.value?.status === 'active' || subscription.value?.status === 'trialing')
  const isPro = computed(() => isSubscribed.value && plan.value === 'pro')
  const isBusiness = computed(() => isSubscribed.value && plan.value === 'business')

  async function fetchSubscription() {
    isLoading.value = true
    try {
      const data = await $fetch<Subscription | null>('/api/billing/subscription')
      subscription.value = data
    } catch {
      subscription.value = null
    } finally {
      isLoading.value = false
    }
  }

  async function checkout(priceId: string) {
    const { url } = await $fetch<{ url: string }>('/api/billing/checkout', {
      method: 'POST',
      body: { priceId },
    })
    await navigateTo(url, { external: true })
  }

  async function manageBilling() {
    const { url } = await $fetch<{ url: string }>('/api/billing/portal', {
      method: 'POST',
    })
    await navigateTo(url, { external: true })
  }

  return {
    subscription,
    plan,
    isSubscribed,
    isPro,
    isBusiness,
    isLoading,
    fetchSubscription,
    checkout,
    manageBilling,
  }
}
