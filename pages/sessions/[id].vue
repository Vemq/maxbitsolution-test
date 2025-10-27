<script setup lang="ts">
  definePageMeta({ title: 'Сеанс' })

  const route = useRoute()
  const toast = useToast()
  const { isAuthorized } = useAuth()
  const cinemaApi = useCinemaApi()
  const { cinemaNameById, movieTitleById } = useCinemaData()

  const sessionId = Number(route.params.id)
  const { data: session } = useAsyncData(`session-${sessionId}`, () => cinemaApi.getSessionById(sessionId))

  const selectedSeats = ref<string[]>([])

  const bookedSeats = computed(
    () => new Set(session.value?.bookedSeats.map(({ rowNumber, seatNumber }) => `${rowNumber}-${seatNumber}`))
  )

  function createSeatRows(row: number, seatsPerRow: number) {
    return Array.from({ length: seatsPerRow }, (_, i) => {
      const isBooked = bookedSeats.value.has(`${row}-${i + 1}`)
      return {
        value: `${row}-${i + 1}`,
        seat: i + 1,
        disabled: isBooked,
        title: 'Место забронировано',
        ...(isBooked && { ui: { base: 'w-8 h-8 bg-error rounded-md' } }),
      }
    })
  }

  async function bookSeats() {
    if (!selectedSeats.value.length) {
      toast.add({ title: 'Выбрете места для бронирования', color: 'warning' })
      return
    }

    if (!isAuthorized.value) {
      toast.add({ title: 'Бронирование доступно только авторизованным пользователям', color: 'error' })
      navigateTo({ path: '/login' })
      return
    }

    const seats = selectedSeats.value.map((selectedSeat) => {
      const [row, seat] = selectedSeat.split('-')
      return { rowNumber: Number(row), seatNumber: Number(seat) }
    })

    await cinemaApi.bookSessionSeats(sessionId, seats)
    selectedSeats.value = []

    navigateTo({ path: '/bookings' })
  }
</script>

<template>
  <div v-if="session" class="flex flex-col gap-4 pb-2">
    <h1 class="text-center text-2xl">Выбрать места</h1>

    <div class="text-sm">
      <p><span class="text-muted">Фильм:</span> {{ movieTitleById[session.movieId] }}</p>
      <p><span class="text-muted">Кинотеатр:</span> {{ cinemaNameById[session.cinemaId] }}</p>
      <p><span class="text-muted">Время:</span> {{ getFormattedDateTime(session.startTime) }}</p>
    </div>

    <div class="flex flex-col gap-4 py-6 max-h-130 max-w-200 overflow-auto">
      <div v-for="row in session.seats.rows" :key="row" class="flex items-center gap-4">
        <span class="text-nowrap w-10">ряд {{ row }}</span>
        <UCheckboxGroup
          v-model="selectedSeats"
          class="gap-8"
          :items="createSeatRows(row, session.seats.seatsPerRow)"
          :ui="{ base: 'w-8 h-8', container: 'w-8 h-8' }"
          color="secondary"
          icon="-"
          orientation="horizontal"
        >
          <template #label="{ item }">
            <label v-if="row === 1" class="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 pr-2">
              {{ item.seat }}
            </label>
          </template>
        </UCheckboxGroup>
      </div>
    </div>

    <UButton class="place-self-center" label="Забронировать" variant="outline" @click="bookSeats()" />
    <div></div>
  </div>
</template>
