<script setup lang="ts">
const props = defineProps<{
  currentPlan?: string
  loading?: boolean
}>()

const emit = defineEmits<{
  selectPlan: [priceId: string]
}>()

const config = useRuntimeConfig()

const plans = [
  {
    name: 'Free',
    price: 0,
    priceId: null,
    description: 'For side projects and experiments',
    features: [
      { text: 'Up to 100 users', included: true },
      { text: 'Basic analytics', included: true },
      { text: 'Community support', included: true },
      { text: 'Custom domain', included: false },
      { text: 'Priority support', included: false },
      { text: 'Advanced analytics', included: false },
      { text: 'Team members', included: false },
      { text: 'SLA guarantee', included: false },
    ],
  },
  {
    name: 'Pro',
    price: 19,
    priceId: 'pro',
    description: 'For growing SaaS businesses',
    popular: true,
    features: [
      { text: 'Unlimited users', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority email support', included: true },
      { text: 'Custom domain', included: true },
      { text: 'API access', included: true },
      { text: 'Webhook integrations', included: true },
      { text: 'Team members (up to 5)', included: false },
      { text: 'SLA guarantee', included: false },
    ],
  },
  {
    name: 'Business',
    price: 49,
    priceId: 'business',
    description: 'For teams that need everything',
    features: [
      { text: 'Unlimited users', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Priority support + Slack', included: true },
      { text: 'Custom domain', included: true },
      { text: 'API access', included: true },
      { text: 'Webhook integrations', included: true },
      { text: 'Unlimited team members', included: true },
      { text: '99.9% SLA guarantee', included: true },
    ],
  },
]

function handleSelect(priceId: string | null) {
  if (!priceId) {
    navigateTo('/register')
    return
  }
  emit('selectPlan', priceId)
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 max-w-5xl mx-auto items-start">
    <BillingPlanCard
      v-for="plan in plans"
      :key="plan.name"
      :name="plan.name"
      :price="plan.price"
      :description="plan.description"
      :features="plan.features"
      :popular="plan.popular"
      :current="currentPlan === plan.priceId || (currentPlan === 'free' && !plan.priceId)"
      :cta-label="plan.price === 0 ? 'Get Started Free' : 'Subscribe'"
      :cta-disabled="loading"
      @select="handleSelect(plan.priceId)"
    />
  </div>
</template>
