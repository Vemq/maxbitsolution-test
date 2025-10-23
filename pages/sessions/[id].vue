<script setup lang="ts">
  import type { Cinema, Movie } from '@/types/types'

  const route = useRoute()
  const cinemaApi = useCinemaApi()

  const sessionId = Number(route.params.id)

  const { data: session } = useAsyncData(`session-${sessionId}`, () => cinemaApi.getSessionById(sessionId))

  const movies = useState<Movie[]>('movies')
  const cinemas = useState<Cinema[]>('cinemas')

  const selectedSeats = ref<string[]>([])

  const cinemaNameById = computed(() =>
    cinemas.value.reduce<Record<string, string>>((acc, cinema) => ((acc[cinema.id] = cinema.name), acc), {})
  )

  const movieTitleeById = computed(() =>
    movies.value.reduce<Record<string, string>>((acc, movie) => ((acc[movie.id] = movie.title), acc), {})
  )

  const bookedSeats = computed(
    () => new Set(session.value?.bookedSeats.map(({ rowNumber, seatNumber }) => `${rowNumber}-${seatNumber}`))
  )

  function getFormattedDate(dateString: string) {
    return new Date(dateString).toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function createSeatRows(row: number, seatsPerRow: number) {
    return Array.from({ length: seatsPerRow }, (_, i) => {
      const isBooked = bookedSeats.value.has(`${row}-${i + 1}`)
      return {
        value: `${row}-${i}`,
        disabled: isBooked,
        ...(isBooked && { class: 'bg-error rounded-md' }),
      }
    })
  }
</script>

<template>
  <div v-if="session" class="flex flex-col gap-4">
    <h1 class="text-center text-2xl">Выбрать места</h1>

    <div class="text-sm">
      <p><span class="text-muted">Фильм:</span> {{ movieTitleeById[session.movieId] }}</p>
      <p><span class="text-muted">Кинотеатр:</span> {{ cinemaNameById[session.cinemaId] }}</p>
      <p><span class="text-muted">Время:</span> {{ getFormattedDate(session.startTime) }}</p>
    </div>

    <div class="flex ml-18 gap-[47px]">
      <span v-for="seat in session.seats.seatsPerRow" :key="seat" class=""> {{ seat }} </span>
    </div>

    <div v-for="row in session.seats.rows" :key="row" class="flex items-center gap-4">
      <span>ряд {{ row }}</span>
      <UCheckboxGroup
        v-model="selectedSeats"
        class="gap-10"
        :items="createSeatRows(row, session.seats.seatsPerRow)"
        :ui="{ base: 'w-10 h-10', container: 'w-10 h-10', item: 'mx-1' }"
        color="secondary"
        icon="-"
        orientation="horizontal"
      />
    </div>

    <div class="place-self-center"><UButton label="Забронировать" variant="outline" /></div>
  </div>
</template>
