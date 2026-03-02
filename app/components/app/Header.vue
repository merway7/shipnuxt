<script setup lang="ts">
const { user, signOut } = useAuth()
const colorMode = useColorMode()
const route = useRoute()

const emit = defineEmits<{
  toggleSidebar: []
}>()

const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (val) => { colorMode.preference = val ? 'dark' : 'light' },
})

const breadcrumb = computed(() => {
  const path = route.path
  if (path === '/dashboard') return null
  const segment = path.split('/').pop()
  if (!segment) return null
  return segment.charAt(0).toUpperCase() + segment.slice(1)
})

const userMenuItems = [
  [{
    label: 'Settings',
    icon: 'i-heroicons-cog-6-tooth',
    click: () => navigateTo('/dashboard/settings'),
  }],
  [{
    label: 'Sign out',
    icon: 'i-heroicons-arrow-right-on-rectangle',
    click: async () => {
      await signOut()
      navigateTo('/login')
    },
  }],
]
</script>

<template>
  <header class="sticky top-0 z-10 flex items-center justify-between h-16 px-4 sm:px-6 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
    <div class="flex items-center gap-3">
      <!-- Mobile menu toggle -->
      <UButton
        icon="i-heroicons-bars-3"
        variant="ghost"
        color="neutral"
        size="sm"
        class="lg:hidden"
        @click="emit('toggleSidebar')"
      />

      <!-- Breadcrumbs -->
      <nav class="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
        <NuxtLink to="/dashboard" class="hover:text-gray-700 dark:hover:text-gray-200">
          Dashboard
        </NuxtLink>
        <template v-if="breadcrumb">
          <UIcon name="i-heroicons-chevron-right" class="w-4 h-4" />
          <span class="text-gray-900 dark:text-white">{{ breadcrumb }}</span>
        </template>
      </nav>
    </div>

    <div class="flex items-center gap-2">
      <!-- Dark mode toggle -->
      <UButton
        :icon="isDark ? 'i-heroicons-sun' : 'i-heroicons-moon'"
        variant="ghost"
        color="neutral"
        size="sm"
        @click="isDark = !isDark"
      />

      <!-- User dropdown -->
      <UDropdownMenu :items="userMenuItems">
        <UButton variant="ghost" color="neutral" class="gap-2">
          <div class="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
            <span class="text-xs font-medium text-primary-700 dark:text-primary-300">
              {{ (user?.name || 'U').charAt(0).toUpperCase() }}
            </span>
          </div>
          <span class="hidden sm:inline text-sm">{{ user?.name }}</span>
        </UButton>
      </UDropdownMenu>
    </div>
  </header>
</template>
