export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading.value) return

  if (!isAuthenticated.value) {
    return navigateTo('/login', {
      redirectCode: 302,
      replace: true,
    })
  }
})
