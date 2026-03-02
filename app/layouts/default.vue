<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white dark:bg-gray-950">
    <header class="border-b border-gray-200 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <NuxtLink to="/" class="text-xl font-bold text-gray-900 dark:text-white">
            {{ appConfig.app.name }}
          </NuxtLink>

          <nav class="hidden sm:flex items-center gap-6">
            <NuxtLink
              to="/#features"
              class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              Features
            </NuxtLink>
            <NuxtLink
              to="/#pricing"
              class="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              Pricing
            </NuxtLink>
            <UButton to="/login" variant="ghost" size="sm">
              Log in
            </UButton>
            <UButton to="/register" size="sm">
              Get Started
            </UButton>
          </nav>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-gray-200 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p class="text-sm text-gray-500 dark:text-gray-400">
            &copy; {{ new Date().getFullYear() }} {{ appConfig.app.name }}. All rights reserved.
          </p>
          <div class="flex items-center gap-6">
            <NuxtLink
              to="/terms"
              class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              Terms
            </NuxtLink>
            <NuxtLink
              to="/privacy"
              class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              Privacy
            </NuxtLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
