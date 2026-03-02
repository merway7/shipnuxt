<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50 dark:bg-gray-950">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ useAppConfig().app.name }}
        </NuxtLink>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Sign in to your account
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

        <!-- Email form -->
        <UForm :state="form" :validate="validate" class="space-y-4" @submit="handleEmailLogin">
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
              placeholder="Enter your password"
              autocomplete="current-password"
              size="lg"
            />
          </UFormField>

          <div class="flex justify-end">
            <NuxtLink
              to="/forgot-password"
              class="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
            >
              Forgot password?
            </NuxtLink>
          </div>

          <UButton type="submit" block size="lg" :loading="loading">
            Sign in
          </UButton>
        </UForm>
      </UCard>

      <p class="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
        Don't have an account?
        <NuxtLink to="/register" class="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400">
          Sign up
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const { signIn } = useAuth()
const toast = useToast()

const loading = ref(false)
const loadingProvider = ref<string | null>(null)

const form = reactive({
  email: '',
  password: '',
})

function validate(state: typeof form) {
  const errors = []
  if (!state.email) errors.push({ path: 'email', message: 'Email is required' })
  if (!state.password) errors.push({ path: 'password', message: 'Password is required' })
  return errors
}

async function handleEmailLogin() {
  loading.value = true
  try {
    const result = await signIn('email', { email: form.email, password: form.password })
    if (result?.error) {
      toast.add({ title: 'Sign in failed', description: result.error.message || 'Invalid credentials', color: 'error' })
      return
    }
    navigateTo('/dashboard')
  } catch {
    toast.add({ title: 'Sign in failed', description: 'An unexpected error occurred', color: 'error' })
  } finally {
    loading.value = false
  }
}

async function handleOAuth(provider: 'google' | 'github') {
  loadingProvider.value = provider
  try {
    await signIn(provider)
  } catch {
    toast.add({ title: 'Sign in failed', description: `Could not sign in with ${provider}`, color: 'error' })
  } finally {
    loadingProvider.value = null
  }
}
</script>
