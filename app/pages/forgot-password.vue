<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-950">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ useAppConfig().app.name }}
        </NuxtLink>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Reset your password
        </p>
      </div>

      <UCard>
        <template v-if="!submitted">
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <UForm :state="form" :validate="validate" class="space-y-4" @submit="handleSubmit">
            <UFormField label="Email" name="email">
              <UInput
                v-model="form.email"
                type="email"
                placeholder="you@example.com"
                autocomplete="email"
                size="lg"
              />
            </UFormField>

            <UButton type="submit" block size="lg" :loading="loading">
              Send reset link
            </UButton>
          </UForm>
        </template>

        <div v-else class="text-center py-4">
          <UIcon name="i-heroicons-envelope" class="w-12 h-12 text-primary-500 mx-auto mb-3" />
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Check your email</h3>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            If an account exists for <strong>{{ form.email }}</strong>, we sent a password reset link.
          </p>
        </div>
      </UCard>

      <p class="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Remember your password?
        <NuxtLink to="/login" class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">
          Sign in
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const { forgotPassword } = useAuth()

const loading = ref(false)
const submitted = ref(false)

const form = reactive({
  email: '',
})

function validate(state: typeof form) {
  const errors = []
  if (!state.email) errors.push({ path: 'email', message: 'Email is required' })
  return errors
}

async function handleSubmit() {
  loading.value = true
  try {
    await forgotPassword(form.email)
  } finally {
    loading.value = false
    submitted.value = true
  }
}
</script>
