export default defineNuxtRouteMiddleware(() => {
  const { isAuthorized } = useAuth()

  if (!isAuthorized.value) {
    return navigateTo('/login')
  }
})
