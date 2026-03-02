<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: ['auth'],
})

const route = useRoute()
const { subscription, plan, isSubscribed, isLoading, fetchSubscription, checkout, manageBilling } = useSubscription()

const toast = useToast()
const checkoutLoading = ref(false)

await fetchSubscription()

if (route.query.success) {
  toast.add({ title: 'Subscription activated!', description: 'Thank you for subscribing.', color: 'success' })
}

if (route.query.canceled) {
  toast.add({ title: 'Checkout canceled', description: 'Your subscription was not changed.', color: 'warning' })
}

async function handleSelectPlan(priceId: string) {
  checkoutLoading.value = true
  try {
    await checkout(priceId)
  } catch (err: any) {
    toast.add({ title: 'Error', description: err.data?.message || 'Failed to start checkout', color: 'error' })
  } finally {
    checkoutLoading.value = false
  }
}

async function handleManageBilling() {
  try {
    await manageBilling()
  } catch (err: any) {
    toast.add({ title: 'Error', description: err.data?.message || 'Failed to open billing portal', color: 'error' })
  }
}

const statusColor = computed(() => {
  switch (subscription.value?.status) {
    case 'active': return 'success'
    case 'trialing': return 'info'
    case 'past_due': return 'warning'
    case 'canceled': return 'error'
    default: return 'neutral'
  }
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Billing</h1>
      <p class="mt-1 text-gray-600 dark:text-gray-400">
        Manage your subscription and billing details.
      </p>
    </div>

    <!-- Current Plan -->
    <UCard class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Current Plan</h2>
          <div class="mt-2 flex items-center gap-3">
            <span class="text-2xl font-bold text-gray-900 dark:text-white capitalize">
              {{ plan }}
            </span>
            <UBadge v-if="subscription" :color="statusColor" variant="soft">
              {{ subscription.status }}
            </UBadge>
          </div>
          <p v-if="subscription?.currentPeriodEnd" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ subscription.cancelAtPeriodEnd ? 'Cancels' : 'Renews' }} on
            {{ new Date(subscription.currentPeriodEnd).toLocaleDateString() }}
          </p>
        </div>

        <UButton
          v-if="isSubscribed"
          color="neutral"
          variant="outline"
          label="Manage Subscription"
          @click="handleManageBilling"
        />
      </div>
    </UCard>

    <!-- Pricing Table -->
    <div>
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        {{ isSubscribed ? 'Change Plan' : 'Choose a Plan' }}
      </h2>

      <BillingPricingTable
        :current-plan="plan"
        :loading="checkoutLoading"
        @select-plan="handleSelectPlan"
      />
    </div>
  </div>
</template>
