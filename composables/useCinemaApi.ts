import type {
  Booking,
  BookedSeat,
  Cinema,
  LoginResponse,
  LoginRequest,
  Movie,
  MovieSession,
  MovieSessionDetails,
} from '@/types/types'

export function useCinemaApi() {
  const token = useCookie<string | null>('cinema-auth-token')
  const toast = useToast()

  const api = $fetch.create({
    baseURL: '/api',
    headers: token.value ? { Authorization: `Bearer ${token.value}` } : {},
    onResponseError: ({ response }) => {
      if (response.status === 401) {
        toast.add({
          title: 'Ошибка',
          description: 'Действие доступно только авторизованным пользователям',
          color: 'error',
        })

        token.value = null
        navigateTo('/login')

        return
      }

      toast.add({ title: 'Ошибка', description: response._data.message, color: 'error' })
    },
  })

  return {
    login: async (credentials: LoginRequest) => {
      const response = await api<LoginResponse>('/login', { method: 'POST', body: credentials })
      return response
    },
    register: async (credentials: LoginRequest) => {
      const response = await api<LoginResponse>('/register', { method: 'POST', body: credentials })
      return response
    },

    getSettings: () => api<{ bookingPaymentTimeSeconds: number }>(`/settings`),

    getMovies: () => api<Movie[]>('/movies'),
    getSessionsByMovie: (movieId: number) => api<MovieSession[]>(`/movies/${movieId}/sessions`),

    getCinemas: () => api<Cinema[]>('/cinemas'),
    getSessionsByCinema: (cinemaId: number) => api<MovieSession[]>(`/cinemas/${cinemaId}/sessions`),

    getSessionById: (movieSessionId: number) => api<MovieSessionDetails>(`/movieSessions/${movieSessionId}`),
    bookSessionSeats: (movieSessionId: number, bookedSeats: BookedSeat[]) =>
      api<{ bookingId: string }>(`/movieSessions/${movieSessionId}/bookings`, {
        method: 'POST',
        body: { seats: bookedSeats },
      }),

    getUserBookings: () => api<Booking[]>('/me/bookings'),
    payBooking: (bookingId: string) => api<{ message: string }>(`/bookings/${bookingId}/payments`, { method: 'POST' }),
  }
}
