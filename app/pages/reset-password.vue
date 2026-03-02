<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-950">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ useAppConfig().app.name }}
        </NuxtLink>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Set a new password
        </p>
      </div>

      <UCard>
        <template v-if="!success">
          <UForm :state="form" :validate="validate" class="space-y-4" @submit="handleReset">
            <UFormField label="New Password" name="password">
              <UInput
                v-model="form.password"
                type="password"
                placeholder="At least 8 characters"
                autocomplete="new-password"
                size="lg"
              />
            </UFormField>

            <UFormField label="Confirm Password" name="confirmPassword">
              <UInput
                v-model="form.confirmPassword"
                type="password"
                placeholder="Confirm your password"
                autocomplete="new-password"
                size="lg"
              />
            </UFormField>

            <UButton type="submit" block size="lg" :loading="loading">
              Reset password
            </UButton>
          </UForm>
        </template>

        <div v-else class="text-center py-4">
          <UIcon name="i-heroicons-check-circle" class="w-12 h-12 text-green-500 mx-auto mb-3" />
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Password reset</h3>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Your password has been reset successfully.
          </p>
          <UButton to="/login" class="mt-4" variant="outline">
            Sign in
          </UButton>
        </div>
      </UCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const route = useRoute()
const { resetPassword } = useAuth()
const toast = useToast()

const loading = ref(false)
const success = ref(false)

const token = computed(() => (route.query.token as string) || '')

const form = reactive({
  password: '',
  confirmPassword: '',
})

function validate(state: typeof form) {
  const errors = []
  if (!state.password) errors.push({ path: 'password', message: 'Password is required' })
  if (state.password.length < 8) errors.push({ path: 'password', message: 'Password must be at least 8 characters' })
  if (state.password !== state.confirmPassword) errors.push({ path: 'confirmPassword', message: 'Passwords do not match' })
  return errors
}

async function handleReset() {
  if (!token.value) {
    toast.add({ title: 'Invalid link', description: 'The reset link is invalid or expired', color: 'error' })
    return
  }

  loading.value = true
  try {
    const result = await resetPassword(token.value, form.password)
    if (result?.error) {
      toast.add({ title: 'Reset failed', description: result.error.message || 'Could not reset password', color: 'error' })
      return
    }
    success.value = true
  } catch {
    toast.add({ title: 'Reset failed', description: 'An unexpected error occurred', color: 'error' })
  } finally {
    loading.value = false
  }
}
</script>
