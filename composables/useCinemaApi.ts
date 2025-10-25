import type { Cinema, LoginResponse, LoginRequest, Movie, MovieSession, MovieSessionDetails } from '@/types/types'

export const useCinemaApi = () => {
  const token = useCookie<string | null>('cinema-auth-token')

  const api = $fetch.create({
    baseURL: '/api',
    headers: token.value ? { Authorization: `Bearer ${token.value}` } : {},
  })

  return {
    register: async (credentials: LoginRequest) => {
      const response = await api<LoginResponse>('/register', { method: 'POST', body: credentials })
      return response
    },

    login: async (credentials: LoginRequest) => {
      const response = await api<LoginResponse>('/login', { method: 'POST', body: credentials })
      return response
    },

    getMovies: () => api<Movie[]>('/movies'),
    getCinemas: () => api<Cinema[]>('/cinemas'),

    getSessionsByMovie: (movieId: number) => api<MovieSession[]>(`/movies/${movieId}/sessions`),
    getSessionsByCinema: (cinemaId: number) => api<MovieSession[]>(`/cinemas/${cinemaId}/sessions`),
    getSessionById: (movieSessionId: number) => api<MovieSessionDetails>(`/movieSessions/${movieSessionId}`),
  }
}
