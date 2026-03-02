export default defineNuxtRouteMiddleware(() => {
  const { user, isLoading } = useAuth()

  if (isLoading.value) return

  if (!user.value || user.value.role !== 'admin') {
    return navigateTo('/dashboard', {
      redirectCode: 302,
      replace: true,
    })
  }
})
