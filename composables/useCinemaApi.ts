interface LoginRequest {
  email: string
  password: string
}

interface LoginResponse {
  token: string
}

interface Movie {
  id: number
  year: number
  title: string
  rating: number
  posterImage: string
  lengthMinutes: number
  description: string
}

interface Cinema {
  id: number
  name: string
  address: string
}

interface Session {
  id: number
  movieId: number
  cinemaId: number
  startTime: string
  price: number
}

export const useCinemaApi = () => {
  const config = useRuntimeConfig()
  const token = useCookie<string | null>('cinema-auth-token')

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    headers: token.value ? { Authorization: `Bearer ${token.value}` } : {},
  })

  return {
    login: (credentials: LoginRequest) => api<LoginResponse>('/login', { method: 'POST', body: credentials }),
    logout: () => {
      token.value = null
    },

    getMovies: () => api<Movie[]>('/movies'),
    getCinemas: () => api<Cinema[]>('/cinemas'),
    getSessions: () => api<Session[]>('/sessions'),
  }
}
