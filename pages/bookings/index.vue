<script setup lang="ts">
  import type { Booking, MovieSessionDetails } from '@/types/types'

  interface GrouppedBookings {
    unpaid: Booking[]
    future: Booking[]
    past: Booking[]
  }

  definePageMeta({ title: 'Мои билеты', middleware: 'auth' })

  const bookingGroupTitles: Record<keyof GrouppedBookings, string> = {
    unpaid: 'Неоплаченные',
    future: 'Будущие',
    past: 'Прошедшие',
  }

  const cinemaApi = useCinemaApi()
  const { cinemaNameById, movieTitleById } = useCinemaData()

  const { data: settings } = await useAsyncData(`settings`, () => cinemaApi.getSettings())

  const { data, refresh: refreshBookingData } = await useAsyncData(
    'user-bookings-and-sessions',
    async () => {
      const bookings = await cinemaApi.getUserBookings()

      // загружаем данные каждого сеанаса,
      // так как в Booking недостаточно даннныхсеанаса для отображения на странице
      // в идеале в Booking с бэка должны возвращаться поля из MovieSession - startTime, movieId и cinemaId
      const sessions = await Promise.all(bookings.map((booking) => cinemaApi.getSessionById(booking.movieSessionId)))
      return { bookings, sessions }
    },
    {
      default: () => ({ bookings: [], sessions: [] }),
    }
  )

  const bookingTileLimitSec = computed(() => settings.value?.bookingPaymentTimeSeconds)

  const bookingGroups = computed(() =>
    data.value.bookings.reduce<GrouppedBookings>(
      (acc, booking) => {
        if (!booking.isPaid) {
          acc.unpaid.push(booking)
          return acc
        }

        if (new Date() > new Date(getBookingSessionStartTime(booking))) {
          acc.past.push(booking)
        } else {
          acc.future.push(booking)
        }

        return acc
      },
      { unpaid: [], past: [], future: [] }
    )
  )

  const hasTickets = computed(() => Object.values(bookingGroups.value).some((group) => group.length > 0))

  const bookedSessionsById = computed(() =>
    data.value.sessions.reduce<Record<number, MovieSessionDetails>>(
      (acc, session) => ((acc[session.id] = session), acc),
      {}
    )
  )

  function getBookingCinemaName(booking: Booking) {
    const session = bookedSessionsById.value[booking.movieSessionId]

    return cinemaNameById.value[session?.cinemaId]
  }

  function getBookingMovieTitle(booking: Booking) {
    const session = bookedSessionsById.value[booking.movieSessionId]

    return movieTitleById.value[session?.movieId]
  }

  function getBookingSessionStartTime(booking: Booking) {
    const session = bookedSessionsById.value[booking.movieSessionId]

    return session.startTime
  }

  function removeBooking(bookingId: string) {
    data.value.bookings = data.value.bookings.filter((booking) => booking.id !== bookingId)
  }

  async function payBookingSeats(bookingId: string) {
    await cinemaApi.payBooking(bookingId)

    refreshBookingData()
  }
</script>

<template>
  <div>
    <h1 class="text-center text-2xl mb-4">Мои билеты</h1>
    <div class="flex flex-col gap-6 max-h-160 overflow-y-auto">
      <template v-for="(bookingGroup, groupKey) in bookingGroups" :key="groupKey">
        <div v-if="bookingGroup?.length">
          <div class="text-muted ml-4">{{ bookingGroupTitles[groupKey] }}</div>
          <USeparator class="my-2" />

          <div v-for="booking in bookingGroup" :key="booking.id" class="flex mt-4">
            <div class="w-1/4">
              <div>{{ getBookingCinemaName(booking) }}</div>
              <div>{{ getBookingMovieTitle(booking) }}</div>
              <div>{{ getFormattedDateTime(getBookingSessionStartTime(booking)) }}</div>
            </div>

            <div class="flex flex-col justify-center w-1/4">
              <div v-for="seat in booking.seats" :key="seat.toString()">
                Ряд {{ seat.rowNumber }}, место {{ seat.seatNumber }}
              </div>
            </div>

            <div class="flex items-center w-1/4">
              <UButton
                v-if="groupKey === 'unpaid'"
                label="Оплатить"
                variant="outline"
                @click="payBookingSeats(booking.id)"
              />
            </div>

            <div class="flex items-center w-1/4">
              <BookingTimer
                v-if="groupKey === 'unpaid' && bookingTileLimitSec"
                :booked-at="booking.bookedAt"
                :time-limit-sec="bookingTileLimitSec"
                @timer-ended="removeBooking(booking.id)"
              />
            </div>
          </div>
        </div>
      </template>

      <UAlert v-if="!hasTickets" title="Пока что у вас нет билетовю" color="neutral" variant="outline">
        <template #description>
          Вы можете выбрать сеанс и забронировать билеты в разделе <ULink to="/movies">Фильмы</ULink> или
          <ULink to="/cinemas">Кинотеатры</ULink>
        </template>
      </UAlert>
    </div>
  </div>
</template>
