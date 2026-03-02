<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
        Welcome back, {{ user?.name?.split(' ')[0] || 'there' }}
      </h1>
      <p class="mt-1 text-gray-600 dark:text-gray-400">
        Here's what's happening with your account.
      </p>
    </div>

    <!-- Stats cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      <UCard v-for="stat in stats" :key="stat.label">
        <div class="flex items-center gap-4">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            :class="stat.bgClass"
          >
            <UIcon :name="stat.icon" class="w-5 h-5" :class="stat.iconClass" />
          </div>
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ stat.label }}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stat.value }}</p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Recent activity -->
    <UCard>
      <template #header>
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
      </template>

      <div class="divide-y divide-gray-200 dark:divide-gray-700">
        <div
          v-for="activity in activities"
          :key="activity.id"
          class="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
        >
          <div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <UIcon :name="activity.icon" class="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-gray-900 dark:text-white">{{ activity.title }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">{{ activity.time }}</p>
          </div>
        </div>
      </div>

      <div v-if="!activities.length" class="text-center py-6">
        <p class="text-sm text-gray-500 dark:text-gray-400">No recent activity</p>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

const { user } = useAuth()

const stats = [
  {
    label: 'Total Users',
    value: '1,234',
    icon: 'i-heroicons-users',
    bgClass: 'bg-blue-100 dark:bg-blue-900/50',
    iconClass: 'text-blue-600 dark:text-blue-400',
  },
  {
    label: 'Revenue',
    value: '$5,678',
    icon: 'i-heroicons-currency-dollar',
    bgClass: 'bg-green-100 dark:bg-green-900/50',
    iconClass: 'text-green-600 dark:text-green-400',
  },
  {
    label: 'Active Plans',
    value: '89',
    icon: 'i-heroicons-chart-bar',
    bgClass: 'bg-purple-100 dark:bg-purple-900/50',
    iconClass: 'text-purple-600 dark:text-purple-400',
  },
]

const activities = [
  { id: 1, title: 'Account created', icon: 'i-heroicons-user-plus', time: 'Just now' },
  { id: 2, title: 'Profile updated', icon: 'i-heroicons-pencil-square', time: '2 hours ago' },
  { id: 3, title: 'Subscription activated', icon: 'i-heroicons-check-circle', time: '1 day ago' },
]
</script>
