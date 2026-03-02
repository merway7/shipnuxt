<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const { isAuthenticated } = useAuth()

function handleSelectPlan(priceId: string) {
  if (!isAuthenticated.value) {
    navigateTo('/register')
    return
  }
  navigateTo(`/dashboard/billing?plan=${priceId}`)
}
</script>

<template>
  <div>
    <!-- Hero -->
    <LandingHero />

    <!-- Features -->
    <LandingFeatures />

    <!-- How It Works -->
    <section class="py-20 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div class="mx-auto max-w-5xl px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Launch in three steps
          </h2>
          <p class="mt-4 text-lg text-gray-600 dark:text-gray-400">
            From zero to production in minutes, not months.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 font-bold text-lg mb-4">
              1
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Clone the repo</h3>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Get the full source code with all features pre-configured and ready to go.
            </p>
          </div>

          <div class="text-center">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 font-bold text-lg mb-4">
              2
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Configure your app</h3>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Set up your environment variables, connect Stripe, and customize your branding.
            </p>
          </div>

          <div class="text-center">
            <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 font-bold text-lg mb-4">
              3
            </div>
            <h3 class="font-semibold text-gray-900 dark:text-white">Deploy and ship</h3>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Push to production with Vercel, Netlify, or any Node.js host. You're live.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="py-20 sm:py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="text-center mb-16">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Simple, transparent pricing
          </h2>
          <p class="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Start free, upgrade when you're ready. No surprises.
          </p>
        </div>

        <BillingPricingTable @select-plan="handleSelectPlan" />
      </div>
    </section>

    <!-- CTA -->
    <LandingCallToAction />
  </div>
</template>
