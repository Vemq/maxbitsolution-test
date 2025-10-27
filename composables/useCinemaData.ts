import type { Cinema, Movie } from '@/types/types'

export function useCinemaData() {
  const movies = useState<Movie[]>('movies')
  const cinemas = useState<Cinema[]>('cinemas')

  const cinemaNameById = computed(() =>
    cinemas.value.reduce<Record<number, string>>((acc, cinema) => ((acc[cinema.id] = cinema.name), acc), {})
  )

  const movieTitleById = computed(() =>
    movies.value.reduce<Record<number, string>>((acc, movie) => ((acc[movie.id] = movie.title), acc), {})
  )

  return { cinemaNameById, movieTitleById }
}
