<script setup lang="ts">
const appConfig = useAppConfig()
const { user, signOut } = useAuth()
const route = useRoute()
const isCollapsed = ref(false)

const isAdmin = computed(() => user.value?.role === 'admin')

const navigation = computed(() => {
  const items = [
    { label: 'Dashboard', icon: 'i-heroicons-home', to: '/dashboard' },
    { label: 'Billing', icon: 'i-heroicons-credit-card', to: '/dashboard/billing' },
    { label: 'Settings', icon: 'i-heroicons-cog-6-tooth', to: '/dashboard/settings' },
  ]

  if (isAdmin.value) {
    items.push({ label: 'Users', icon: 'i-heroicons-users', to: '/admin' })
  }

  return items
})

function isActive(to: string): boolean {
  if (to === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(to)
}

async function handleSignOut() {
  await signOut()
  navigateTo('/login')
}

function toggleSidebar() {
  isCollapsed.value = !isCollapsed.value
}

defineExpose({ toggle: toggleSidebar, isCollapsed })
</script>

<template>
  <aside
    class="flex flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 h-full transition-all duration-200"
    :class="isCollapsed ? 'w-16' : 'w-64'"
  >
    <!-- CUSTOMIZE: Replace logo icon and app name -->
    <div class="flex items-center gap-2 px-4 h-16 border-b border-gray-200 dark:border-gray-800 shrink-0">
      <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shrink-0">
        <UIcon name="i-heroicons-rocket-launch" class="text-white text-lg" />
      </div>
      <span v-if="!isCollapsed" class="font-bold text-lg text-gray-900 dark:text-white">{{ appConfig.app.name }}</span>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
      <NuxtLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
        :class="
          isActive(item.to)
            ? 'bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
        "
      >
        <UIcon :name="item.icon" class="w-5 h-5 shrink-0" />
        <span v-if="!isCollapsed">{{ item.label }}</span>
      </NuxtLink>

      <!-- Admin section divider -->
      <div v-if="isAdmin" class="pt-4 pb-2 px-3">
        <span v-if="!isCollapsed" class="text-xs font-semibold uppercase text-gray-400 dark:text-gray-500 tracking-wider">
          Admin
        </span>
        <hr v-else class="border-gray-200 dark:border-gray-800" />
      </div>
    </nav>

    <!-- User info -->
    <div class="border-t border-gray-200 dark:border-gray-800 px-3 py-3 shrink-0">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center shrink-0">
          <span class="text-sm font-medium text-primary-700 dark:text-primary-300">
            {{ (user?.name || 'U').charAt(0).toUpperCase() }}
          </span>
        </div>
        <div v-if="!isCollapsed" class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ user?.name }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ user?.email }}</p>
        </div>
        <UButton
          v-if="!isCollapsed"
          icon="i-heroicons-arrow-right-on-rectangle"
          variant="ghost"
          color="neutral"
          size="xs"
          @click="handleSignOut"
        />
      </div>
    </div>
  </aside>
</template>
