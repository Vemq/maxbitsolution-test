import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import BookingsPage from '@/pages/bookings/index.vue'
import type { Booking, MovieSessionDetails } from '@/types/types'

const mockPayBooking = vi.fn()
const mockRefresh = vi.fn()
const mockGetUserBookings = vi.fn()
const mockGetSessionById = vi.fn()
const mockGetSettings = vi.fn()

mockNuxtImport('useCinemaApi', () => {
  return () => ({
    getUserBookings: mockGetUserBookings,
    getSessionById: mockGetSessionById,
    getSettings: mockGetSettings,
    payBooking: mockPayBooking,
  })
})

mockNuxtImport('useCinemaData', () => {
  return () => ({
    cinemaNameById: { value: { 10: 'Кинотеатр Тест' } },
    movieTitleById: { value: { 100: 'Фильм Тест' } },
  })
})

mockNuxtImport('useAsyncData', () => {
  return vi.fn(async (key, handler) => {
    const data = await handler()
    return { data: ref(data), refresh: mockRefresh }
  })
})

mockNuxtImport('definePageMeta', () => vi.fn())

describe('BookingsPage.vue', () => {
  const mockBookings: Booking[] = [
    {
      id: 'b1',
      userId: 1,
      movieSessionId: 1,
      sessionId: 1,
      isPaid: false,
      bookedAt: new Date().toISOString(),
      seats: [{ rowNumber: 3, seatNumber: 5 }],
    },
  ]

  const mockSessions: MovieSessionDetails[] = [
    {
      id: 1,
      cinemaId: 10,
      movieId: 100,
      seats: { rows: 10, seatsPerRow: 5 },
      bookedSeats: [{ rowNumber: 10, seatNumber: 5 }],
      startTime: new Date(Date.now() + 3600 * 1000).toISOString(),
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()

    mockGetUserBookings.mockResolvedValue(mockBookings)
    mockGetSessionById.mockResolvedValue(mockSessions[0])
    mockGetSettings.mockResolvedValue({ bookingPaymentTimeSeconds: 600 })
  })

  it('Рендерит группу "Неоплаченные" с кнопкой "Оплатить"', async () => {
    const wrapper = await mountSuspended(BookingsPage)
    await nextTick()

    expect(wrapper.text()).toContain('Мои билеты')
    expect(wrapper.text()).toContain('Неоплаченные')
    expect(wrapper.text()).toContain('Кинотеатр Тест')
    expect(wrapper.text()).toContain('Фильм Тест')

    const payButton = wrapper.find('button')
    expect(payButton.exists()).toBe(true)
    expect(payButton.text()).toContain('Оплатить')
  })

  it('При нажатии на "Оплатить" вызывает payBooking и refreshBookingData', async () => {
    const wrapper = await mountSuspended(BookingsPage)
    await nextTick()

    const payButton = wrapper.find('button')
    await payButton.trigger('click')

    expect(mockPayBooking).toHaveBeenCalledWith('b1')
    expect(mockRefresh).toHaveBeenCalled()
  })
})
