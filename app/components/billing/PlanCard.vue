<script setup lang="ts">
interface Feature {
  text: string
  included: boolean
}

interface Props {
  name: string
  price: number
  period?: string
  description: string
  features: Feature[]
  popular?: boolean
  current?: boolean
  ctaLabel?: string
  ctaDisabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  period: '/mo',
  popular: false,
  current: false,
  ctaLabel: 'Get Started',
  ctaDisabled: false,
})

const emit = defineEmits<{
  select: []
}>()
</script>

<template>
  <UCard
    :class="[
      'relative flex flex-col',
      popular ? 'ring-2 ring-primary-500 shadow-xl scale-105' : 'ring-1 ring-gray-200 dark:ring-gray-800',
    ]"
  >
    <div v-if="popular" class="absolute -top-3 left-1/2 -translate-x-1/2">
      <UBadge color="primary" size="sm">
        Most Popular
      </UBadge>
    </div>

    <div v-if="current" class="absolute -top-3 right-4">
      <UBadge color="neutral" variant="soft" size="sm">
        Current Plan
      </UBadge>
    </div>

    <div class="text-center mb-6">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
        {{ name }}
      </h3>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {{ description }}
      </p>
      <div class="mt-4">
        <span class="text-4xl font-bold text-gray-900 dark:text-white">
          {{ price === 0 ? 'Free' : `$${price}` }}
        </span>
        <span v-if="price > 0" class="text-gray-500 dark:text-gray-400">
          {{ period }}
        </span>
      </div>
    </div>

    <ul class="flex-1 space-y-3 mb-6">
      <li
        v-for="feature in features"
        :key="feature.text"
        class="flex items-start gap-2"
      >
        <UIcon
          :name="feature.included ? 'i-lucide-check' : 'i-lucide-x'"
          :class="feature.included ? 'text-primary-500' : 'text-gray-300 dark:text-gray-600'"
          class="mt-0.5 shrink-0"
        />
        <span
          :class="feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-600'"
          class="text-sm"
        >
          {{ feature.text }}
        </span>
      </li>
    </ul>

    <UButton
      block
      :color="popular ? 'primary' : 'neutral'"
      :variant="popular ? 'solid' : 'outline'"
      :disabled="ctaDisabled || current"
      :label="current ? 'Current Plan' : ctaLabel"
      @click="emit('select')"
    />
  </UCard>
</template>
