import type { Cinema, LoginResponse, LoginRequest, Movie, Session } from '@/types/types'

export const useCinemaApi = () => {
  const token = useCookie<string | null>('cinema-auth-token')

  const api = $fetch.create({
    baseURL: '/api',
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

    getSessionsByMovie: (movieId: number) => api<Session[]>(`/movies/${movieId}/sessions`),
    getSessionsByCinema: (cinemaId: number) => api<Session[]>(`/cinemas/${cinemaId}/sessions`),
  }
}
