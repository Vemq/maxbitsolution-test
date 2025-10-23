<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const menuItems: TabsItem[] = [
    { label: 'Фильмы', value: '/movies' },
    { label: 'Кинотеатры', value: '/cinemas' },
    { label: 'Мои билеты', value: '/tickets' },
    { label: 'Вход', value: '/login' },
  ] as const

  const route = useRoute()
  const cinemaApi = useCinemaApi()

  const { data: moviesData } = await useAsyncData('movies', () => cinemaApi.getMovies(), { default: () => [] })
  const { data: cinemasData } = await useAsyncData('cinemas', () => cinemaApi.getCinemas(), { default: () => [] })

  const movies = useState('movies', () => moviesData.value)
  const cinemas = useState('cinemas', () => cinemasData.value)

  movies.value = moviesData.value
  cinemas.value = cinemasData.value

  const activeMenuItem = computed({
    get: () => (route.path as string) || 'movies',
    set: (activeMenuItem) => navigateTo({ path: activeMenuItem }),
  })

  const title = computed(() => menuItems.find((item) => item.value === activeMenuItem.value)?.label)
</script>

<template>
  <div class="mx-auto w-256 h-192 mt-12">
    <div class="text-2xl mb-4">{{ title }}</div>
    <UCard class="p-6 h-full" variant="subtle">
      <div class="flex">
        <div class="w-50">
          <UTabs
            v-model="activeMenuItem"
            :content="false"
            :items="menuItems"
            color="secondary"
            orientation="vertical"
            size="xl"
            variant="link"
          />
        </div>

        <div class="w-full max-h-170 overflow-y-auto"><NuxtPage /></div>
      </div>
    </UCard>
  </div>
</template>
