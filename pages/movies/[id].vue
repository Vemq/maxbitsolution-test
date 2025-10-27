<script setup lang="ts">
  import type { Movie } from '@/types/types'

  definePageMeta({ title: 'Фильм' })

  const config = useRuntimeConfig()
  const route = useRoute()
  const cinemaApi = useCinemaApi()

  const movieId = Number(route.params.id)

  const { data: movieSessions } = useAsyncData(
    `movie-sessions-${movieId}`,
    () => cinemaApi.getSessionsByMovie(movieId),
    { default: () => [] }
  )

  const movies = useState<Movie[]>('movies')
  const movie = computed(() => movies.value.find((movie) => movie.id === movieId))
</script>

<template>
  <div v-if="movie" class="flex flex-col gap-4 px-4">
    <h1 class="text-center text-2xl mb-4">{{ movie.title }}</h1>

    <div class="flex gap-4">
      <img class="w-25" :src="`${config.public.apiBase}${movie.posterImage}`" :alt="`Постер ${movie.title}`" />
      <div>
        <p class="mb-2 text-base">{{ movie.description }}</p>
        <p>Год: {{ movie.year }}</p>
        <p>Продолжительность: {{ getFormattedMovieLength(movie.lengthMinutes) }}</p>
        <p>Рейтинг: {{ movie.rating }}</p>
      </div>
    </div>

    <SessionsList class="max-h-115 overflow-y-auto" :sessions="movieSessions" mode="movie" />
  </div>
</template>
