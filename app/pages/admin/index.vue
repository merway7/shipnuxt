<script setup lang="ts">
import type { PaginatedResponse, UserWithSubscription, AdminStats } from '~~/shared/types'

definePageMeta({
  layout: 'dashboard',
  middleware: ['auth', 'admin'],
})

const search = ref('')
const page = ref(1)
const perPage = 20

const { data: statsData } = await useFetch<AdminStats>('/api/admin/stats')

const { data: usersData, status } = await useFetch<PaginatedResponse<UserWithSubscription>>(
  '/api/admin/users',
  {
    query: computed(() => ({
      page: page.value,
      perPage,
      search: search.value || undefined,
    })),
    watch: [page, search],
  }
)

const columns = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'role', header: 'Role' },
  { accessorKey: 'subscription', header: 'Subscription' },
  { accessorKey: 'createdAt', header: 'Joined' },
]

const totalPages = computed(() =>
  Math.ceil((usersData.value?.total ?? 0) / perPage)
)

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function statusColor(status?: string): string {
  switch (status) {
    case 'active': return 'success'
    case 'trialing': return 'info'
    case 'past_due': return 'warning'
    case 'canceled': return 'error'
    default: return 'neutral'
  }
}

let searchTimeout: ReturnType<typeof setTimeout>
watch(search, () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    page.value = 1
  }, 300)
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold">Admin Dashboard</h1>
      <p class="text-muted mt-1">Manage users and view platform metrics.</p>
    </div>

    <!-- Stats cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UCard>
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg bg-primary-50 dark:bg-primary-950">
            <UIcon name="i-lucide-users" class="text-primary-500 text-xl" />
          </div>
          <div>
            <p class="text-sm text-muted">Total Users</p>
            <p class="text-2xl font-bold">{{ statsData?.totalUsers ?? 0 }}</p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg bg-success-50 dark:bg-success-950">
            <UIcon name="i-lucide-credit-card" class="text-success-500 text-xl" />
          </div>
          <div>
            <p class="text-sm text-muted">Active Subscriptions</p>
            <p class="text-2xl font-bold">{{ statsData?.activeSubscriptions ?? 0 }}</p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg bg-warning-50 dark:bg-warning-950">
            <UIcon name="i-lucide-dollar-sign" class="text-warning-500 text-xl" />
          </div>
          <div>
            <p class="text-sm text-muted">MRR</p>
            <p class="text-2xl font-bold">${{ statsData?.mrr ?? 0 }}</p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg bg-info-50 dark:bg-info-950">
            <UIcon name="i-lucide-user-plus" class="text-info-500 text-xl" />
          </div>
          <div>
            <p class="text-sm text-muted">New This Month</p>
            <p class="text-2xl font-bold">{{ statsData?.newUsersThisMonth ?? 0 }}</p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Users table -->
    <UCard>
      <template #header>
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-lg font-semibold">Users</h2>
          <UInput
            v-model="search"
            icon="i-lucide-search"
            placeholder="Search users..."
            class="w-64"
          />
        </div>
      </template>

      <UTable
        :data="usersData?.data ?? []"
        :columns="columns"
        :loading="status === 'pending'"
      >
        <template #name-cell="{ row }">
          <div class="flex items-center gap-2">
            <UAvatar :src="row.original.image" :alt="row.original.name" size="xs" />
            <span class="font-medium">{{ row.original.name }}</span>
          </div>
        </template>

        <template #role-cell="{ row }">
          <UBadge
            :color="row.original.role === 'admin' ? 'primary' : 'neutral'"
            variant="subtle"
            size="sm"
          >
            {{ row.original.role }}
          </UBadge>
        </template>

        <template #subscription-cell="{ row }">
          <UBadge
            :color="statusColor(row.original.subscription?.status)"
            variant="subtle"
            size="sm"
          >
            {{ row.original.subscription?.plan ?? 'free' }}
            <span v-if="row.original.subscription?.status" class="ml-1 opacity-60">
              ({{ row.original.subscription.status }})
            </span>
          </UBadge>
        </template>

        <template #createdAt-cell="{ row }">
          {{ formatDate(row.original.createdAt) }}
        </template>
      </UTable>

      <template #footer>
        <div class="flex items-center justify-between">
          <p class="text-sm text-muted">
            {{ usersData?.total ?? 0 }} total users
          </p>
          <UPagination
            v-if="totalPages > 1"
            v-model="page"
            :total="usersData?.total ?? 0"
            :items-per-page="perPage"
          />
        </div>
      </template>
    </UCard>
  </div>
</template>
