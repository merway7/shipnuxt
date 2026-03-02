<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-950">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ useAppConfig().app.name }}
        </NuxtLink>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Create your account
        </p>
      </div>

      <UCard>
        <!-- OAuth buttons -->
        <div class="space-y-3">
          <UButton
            block
            variant="outline"
            color="neutral"
            icon="i-simple-icons-google"
            :loading="loadingProvider === 'google'"
            @click="handleOAuth('google')"
          >
            Continue with Google
          </UButton>
          <UButton
            block
            variant="outline"
            color="neutral"
            icon="i-simple-icons-github"
            :loading="loadingProvider === 'github'"
            @click="handleOAuth('github')"
          >
            Continue with GitHub
          </UButton>
        </div>

        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200 dark:border-gray-700" />
          </div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-white dark:bg-gray-900 px-2 text-gray-500 dark:text-gray-400">
              Or continue with email
            </span>
          </div>
        </div>

        <UForm v-if="!success" :state="form" :validate="validate" class="space-y-4" @submit="handleRegister">
          <UFormField label="Name" name="name">
            <UInput
              v-model="form.name"
              placeholder="Your name"
              autocomplete="name"
              size="lg"
            />
          </UFormField>

          <UFormField label="Email" name="email">
            <UInput
              v-model="form.email"
              type="email"
              placeholder="you@example.com"
              autocomplete="email"
              size="lg"
            />
          </UFormField>

          <UFormField label="Password" name="password">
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
            Create account
          </UButton>
        </UForm>

        <div v-else class="text-center py-4">
          <UIcon name="i-heroicons-check-circle" class="w-12 h-12 text-green-500 mx-auto mb-3" />
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Check your email</h3>
          <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            We sent a verification link to <strong>{{ form.email }}</strong>. Click it to activate your account.
          </p>
        </div>
      </UCard>

      <p class="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Already have an account?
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

const { signUp, signIn } = useAuth()
const toast = useToast()

const loading = ref(false)
const loadingProvider = ref<string | null>(null)
const success = ref(false)

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

function validate(state: typeof form) {
  const errors = []
  if (!state.name) errors.push({ path: 'name', message: 'Name is required' })
  if (!state.email) errors.push({ path: 'email', message: 'Email is required' })
  if (!state.password) errors.push({ path: 'password', message: 'Password is required' })
  if (state.password.length < 8) errors.push({ path: 'password', message: 'Password must be at least 8 characters' })
  if (state.password !== state.confirmPassword) errors.push({ path: 'confirmPassword', message: 'Passwords do not match' })
  return errors
}

async function handleRegister() {
  loading.value = true
  try {
    const result = await signUp({ name: form.name, email: form.email, password: form.password })
    if (result?.error) {
      toast.add({ title: 'Registration failed', description: result.error.message || 'Could not create account', color: 'error' })
      return
    }
    success.value = true
  } catch {
    toast.add({ title: 'Registration failed', description: 'An unexpected error occurred', color: 'error' })
  } finally {
    loading.value = false
  }
}

async function handleOAuth(provider: 'google' | 'github') {
  loadingProvider.value = provider
  try {
    await signIn(provider)
  } catch {
    toast.add({ title: 'Sign up failed', description: `Could not sign up with ${provider}`, color: 'error' })
  } finally {
    loadingProvider.value = null
  }
}
</script>
