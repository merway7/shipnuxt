<script setup lang="ts">
</script>

<template>
  <section class="relative overflow-hidden py-24 sm:py-32">
    <div class="mx-auto max-w-4xl text-center px-6">
      <UBadge color="primary" variant="soft" size="lg" class="mb-6">
        Built with Nuxt 4
      </UBadge>

      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
        Ship your SaaS
        <span class="text-primary-500">faster</span>
        with Nuxt 4
      </h1>

      <p class="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Authentication, billing, dashboards, and admin panels — all pre-built so you can focus on what makes your product unique.
      </p>

      <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <UButton
          to="/register"
          size="xl"
          color="primary"
          label="Get Started Free"
          trailing-icon="i-lucide-arrow-right"
        />
        <UButton
          to="https://github.com"
          size="xl"
          color="neutral"
          variant="outline"
          label="View on GitHub"
          leading-icon="i-lucide-github"
          external
        />
      </div>

      <p class="mt-4 text-sm text-gray-500 dark:text-gray-500">
        No credit card required. Start building in minutes.
      </p>
    </div>
  </section>
</template>
