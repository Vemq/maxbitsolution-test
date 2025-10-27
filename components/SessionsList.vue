<script setup lang="ts">
  import type { Cinema, Movie, MovieSession } from '@/types/types'

  const props = defineProps<{
    mode: 'movie' | 'cinema'
    sessions: MovieSession[]
  }>()

  const movies = useState<Movie[]>('movies')
  const cinemas = useState<Cinema[]>('cinemas')

  const groupedSessions = computed(() =>
    props.sessions.reduce<Record<string, Record<number, MovieSession[]>>>((acc, session) => {
      if (new Date() > new Date(session.startTime)) {
        return acc
      }

      const startTimeDay = session.startTime.split('T')[0]

      const groupPropertyKey = props.mode === 'movie' ? 'cinemaId' : 'movieId'
      const groupProperty = session[groupPropertyKey]

      if (!acc[startTimeDay]) {
        acc[startTimeDay] = {}
      }

      if (!acc[startTimeDay][groupProperty]) {
        acc[startTimeDay][groupProperty] = []
      }

      acc[startTimeDay][groupProperty].push(session)

      return acc
    }, {})
  )

  const sessionStartDays = computed(() => Object.keys(groupedSessions.value))

  const cinemaNameById = computed(() =>
    cinemas.value.reduce<Record<string, string>>((acc, cinema) => ((acc[cinema.id] = cinema.name), acc), {})
  )

  const movieTitleeById = computed(() =>
    movies.value.reduce<Record<string, string>>((acc, movie) => ((acc[movie.id] = movie.title), acc), {})
  )

  function getSessionGroutTitle(groupId: number) {
    return props.mode === 'movie' ? cinemaNameById.value[groupId] : movieTitleeById.value[groupId]
  }
</script>

<template>
  <div class="flex flex-col gap-4 px-4">
    <div v-for="sessionStartDay in sessionStartDays" :key="sessionStartDay">
      <span class="text-sm text-muted ml-2">
        {{ getFormattedDate(sessionStartDay) }}
      </span>

      <USeparator class="my-2" />

      <div v-for="(cinemaSessions, groupId) in groupedSessions[sessionStartDay]" :key="groupId">
        <div class="flex mb-5">
          <div class="flex w-1/2">{{ getSessionGroutTitle(groupId) }}</div>
          <div class="flex w-1/2 flex-wrap gap-2 items-start">
            <UButton
              v-for="session in cinemaSessions"
              :key="session.id"
              :label="getFormattedTime(session.startTime)"
              variant="outline"
              @click="navigateTo(`/sessions/${session.id}`)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
