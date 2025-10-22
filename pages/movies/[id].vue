<script setup lang="ts">
  import type { Cinema, Movie, Session } from '@/types/types'

  const config = useRuntimeConfig()
  const route = useRoute()
  const cinemaApi = useCinemaApi()

  const movieId = Number(route.params.id)

  const { data: sessions } = useAsyncData(`movie-sessions-${movieId}`, () => cinemaApi.getSessionsByMovie(movieId), {
    default: () => [],
  })

  const movies = useState<Movie[]>('movies')
  const cinemas = useState<Cinema[]>('cinemas')

  const movie = computed(() => movies.value.find((movie) => movie.id === movieId))

  const groupedSessions = computed(() =>
    sessions.value.reduce<Record<string, Record<number, Session[]>>>((acc, session) => {
      const startTimeDay = session.startTime.split('T')[0]

      if (!acc[startTimeDay]) {
        acc[startTimeDay] = {}
      }

      if (!acc[startTimeDay][session.cinemaId]) {
        acc[startTimeDay][session.cinemaId] = []
      }

      acc[startTimeDay][session.cinemaId].push(session)

      return acc
    }, {})
  )

  const sessionStartDays = computed(() => Object.keys(groupedSessions.value))

  const cinemaNameById = computed(() =>
    cinemas.value.reduce<Record<string, string>>((acc, cinema) => ((acc[cinema.id] = cinema.name), acc), {})
  )
</script>

<template>
  <div v-if="movie" class="flex flex-col gap-4 px-4">
    <h1 class="text-center text-2xl mb-4">{{ movie.title }}</h1>

    <div class="flex gap-4">
      <img class="w-25" :src="`${config.public.apiBase}${movie.posterImage}`" :alt="`Постер ${movie.title}`" />
      <div>
        <p class="mb-2 text-base">{{ movie.description }}</p>
        <p>Год: {{ movie.year }}</p>
        <p>Продолжительность: {{ movie.lengthMinutes }}</p>
        <p>Рейтинг: {{ movie.rating }}</p>
      </div>
    </div>

    <div v-for="sessionStartDay in sessionStartDays" :key="sessionStartDay">
      <span class="text-sm text-muted ml-2">
        {{ `${sessionStartDay.slice(8, 10)}.${sessionStartDay.slice(5, 7)}` }}
      </span>

      <USeparator class="my-2" />

      <div v-for="(cinemaSessions, cinemaId) in groupedSessions[sessionStartDay]" :key="cinemaId">
        <div class="flex mb-5">
          <div class="flex w-1/2">{{ cinemaNameById[cinemaId] }}</div>
          <div class="flex w-1/2 flex-wrap gap-2">
            <UButton
              v-for="session in cinemaSessions"
              :key="session.id"
              :label="session.startTime.slice(11, 16)"
              variant="outline"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
