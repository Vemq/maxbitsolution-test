export const useAuth = () => {
  const token = useCookie<string | null>('cinema-auth-token')
  const api = useCinemaApi()

  const isAuthorized = computed(() => !!token.value)

  async function login(username: string, password: string) {
    const response = await api.login({ username, password })

    token.value = response.token
  }

  async function register(username: string, password: string) {
    await api.register({ username, password })
  }

  function logout() {
    token.value = null
  }

  return { isAuthorized, token, login, register, logout }
}
