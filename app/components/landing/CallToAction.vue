<script setup lang="ts">
</script>

<template>
  <section class="py-20 sm:py-24">
    <div class="mx-auto max-w-4xl px-6">
      <UCard class="text-center py-12 px-8 bg-primary-50 dark:bg-primary-950/50">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          Ready to ship?
        </h2>
        <p class="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Stop spending weeks on boilerplate. Get a production-ready SaaS foundation and launch your product today.
        </p>
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <UButton
            to="/register"
            size="xl"
            color="primary"
            label="Start Building Now"
            trailing-icon="i-lucide-arrow-right"
          />
        </div>
        <div class="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
          <span class="flex items-center gap-1">
            <UIcon name="i-lucide-check" class="text-primary-500" />
            Free tier available
          </span>
          <span class="flex items-center gap-1">
            <UIcon name="i-lucide-check" class="text-primary-500" />
            No credit card required
          </span>
          <span class="flex items-center gap-1">
            <UIcon name="i-lucide-check" class="text-primary-500" />
            Cancel anytime
          </span>
        </div>
      </UCard>
    </div>
  </section>
</template>
