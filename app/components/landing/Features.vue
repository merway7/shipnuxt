<script setup lang="ts">
const features = [
  {
    icon: 'i-lucide-shield-check',
    title: 'Authentication',
    description: 'Email, Google, and GitHub sign-in with Better Auth. Session management, password reset, and account deletion included.',
  },
  {
    icon: 'i-lucide-credit-card',
    title: 'Stripe Billing',
    description: 'Subscription management with checkout, customer portal, webhooks, and plan-based access control out of the box.',
  },
  {
    icon: 'i-lucide-layout-dashboard',
    title: 'Dashboard',
    description: 'Pre-built dashboard layout with sidebar navigation, user settings, and responsive design for all screen sizes.',
  },
  {
    icon: 'i-lucide-shield',
    title: 'Admin Panel',
    description: 'User management, analytics overview, and system monitoring. Role-based access control built in.',
  },
  {
    icon: 'i-lucide-database',
    title: 'Database Ready',
    description: 'SQLite with Drizzle ORM and type-safe migrations. Easy to swap for PostgreSQL or MySQL when you scale.',
  },
  {
    icon: 'i-lucide-mail',
    title: 'Transactional Email',
    description: 'Resend integration for welcome emails, password resets, and notifications. HTML templates included.',
  },
]
</script>

<template>
  <section class="py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Everything you need to launch
        </h2>
        <p class="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Stop rebuilding the same features for every project. Start with a production-ready foundation.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <UCard v-for="feature in features" :key="feature.title">
          <div class="flex items-start gap-4">
            <div class="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-950">
              <UIcon :name="feature.icon" class="text-xl text-primary-500" />
            </div>
            <div>
              <h3 class="font-semibold text-gray-900 dark:text-white">
                {{ feature.title }}
              </h3>
              <p class="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {{ feature.description }}
              </p>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
