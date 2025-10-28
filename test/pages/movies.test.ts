import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import MoviesTable from '@/pages/movies/index.vue'
import type { Movie } from '@/types/types'

mockNuxtImport('navigateTo', () => {
  return vi.fn((path: string) => {
    return path
  })
})

mockNuxtImport('useRuntimeConfig', () => {
  return () => {
    return {
      public: {
        apiBase: 'https://example.com',
      },
    }
  }
})

describe('MoviesTable.vue', () => {
  const mockMovies: Movie[] = [
    {
      id: 1,
      year: 1990,
      title: 'Кино 1',
      rating: 9,
      posterImage: '/img/movie1.jpg',
      lengthMinutes: 120,
      description: 'Кино 1 - описание',
    },
  ]

  beforeEach(() => {
    const moviesState = useState<Movie[]>('movies')
    moviesState.value = mockMovies
  })

  it('Рендерит таблицу с фильмами и корректный src у изображения', async () => {
    const wrapper = await mountSuspended(MoviesTable)

    await nextTick()

    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('https://example.com/img/movie1.jpg')

    expect(wrapper.text()).toContain('Кино 1')
  })

  it('Вызывает navigateTo при нажатии на кнопку "Посмотреть сеансы"', async () => {
    const { navigateTo } = await import('#app')
    const wrapper = await mountSuspended(MoviesTable)

    await nextTick()

    const button = wrapper.find('button')
    expect(button.exists()).toBe(true)
    expect(button.text()).toContain('Посмотреть сеансы')

    await button.trigger('click')

    expect(navigateTo).toHaveBeenCalledWith('/movies/1')
  })
})
