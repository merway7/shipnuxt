import { createAuthClient } from 'better-auth/vue'

const authClient = createAuthClient({
  baseURL: import.meta.server
    ? (process.env.BETTER_AUTH_URL || 'http://localhost:3000')
    : window.location.origin,
})

export function useAuth() {
  const session = authClient.useSession()

  const user = computed(() => session.value?.data?.user ?? null)
  const isAuthenticated = computed(() => !!user.value)
  const isLoading = computed(() => session.value?.isPending ?? true)

  async function signIn(provider: 'email' | 'google' | 'github', credentials?: { email: string; password: string }) {
    if (provider === 'email' && credentials) {
      return authClient.signIn.email({
        email: credentials.email,
        password: credentials.password,
      })
    }

    if (provider === 'google') {
      return authClient.signIn.social({ provider: 'google' })
    }

    if (provider === 'github') {
      return authClient.signIn.social({ provider: 'github' })
    }
  }

  async function signUp(data: { name: string; email: string; password: string }) {
    return authClient.signUp.email({
      name: data.name,
      email: data.email,
      password: data.password,
    })
  }

  async function signOut() {
    return authClient.signOut()
  }

  async function forgotPassword(email: string) {
    return authClient.forgetPassword({
      email,
      redirectTo: '/reset-password',
    })
  }

  async function resetPassword(token: string, newPassword: string) {
    return authClient.resetPassword({
      newPassword,
      token,
    })
  }

  async function updateUser(data: { name?: string; email?: string }) {
    return authClient.updateUser(data)
  }

  async function changePassword(currentPassword: string, newPassword: string) {
    return authClient.changePassword({
      currentPassword,
      newPassword,
    })
  }

  async function deleteAccount() {
    return authClient.deleteUser()
  }

  return {
    user,
    session,
    isAuthenticated,
    isLoading,
    signIn,
    signUp,
    signOut,
    forgotPassword,
    resetPassword,
    updateUser,
    changePassword,
    deleteAccount,
  }
}
