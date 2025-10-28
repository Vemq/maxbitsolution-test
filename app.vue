<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const route = useRoute()
  const cinemaApi = useCinemaApi()
  const { isAuthorized, logout } = useAuth()

  useHead({ title: () => route.meta.title as string })

  // загружаем сразу данные всех фильмов и кинотеатров,
  // так как нет отдельных запросов получения конкретного фильма или кинотеатра
  const { data: moviesData } = await useAsyncData('movies', () => cinemaApi.getMovies(), { default: () => [] })
  const { data: cinemasData } = await useAsyncData('cinemas', () => cinemaApi.getCinemas(), { default: () => [] })

  useState('movies', () => moviesData.value)
  useState('cinemas', () => cinemasData.value)

  const isLogoutModalOpen = ref(false)

  const menuItems = computed(() => {
    const items: TabsItem[] = [
      { label: 'Фильмы', value: '/movies' },
      { label: 'Кинотеатры', value: '/cinemas' },
    ]

    if (isAuthorized.value) {
      items.push({ label: 'Мои билеты', value: '/bookings' }, { label: 'Выход', value: 'logout' })
    } else {
      items.push({ label: 'Вход', value: '/login' })
    }

    return items
  })

  const activeMenuItem = computed(() => route.path)

  function openMenuPage(page: string) {
    if (page === route.path) return

    if (page === 'logout') {
      isLogoutModalOpen.value = true
      return
    }

    navigateTo({ path: page as string })
  }

  function logoutUser() {
    logout()
    isLogoutModalOpen.value = false

    if (route.path === '/bookings') {
      navigateTo({ path: '/movies' })
    }
  }
</script>

<template>
  <UApp>
    <div class="mx-auto w-256 h-192 mt-12">
      <div class="text-2xl mb-4">{{ route.meta.title }}</div>
      <UCard class="p-6 h-full" variant="subtle">
        <div class="flex">
          <div class="w-50">
            <UTabs
              :model-value="activeMenuItem"
              :content="false"
              :items="menuItems"
              color="secondary"
              orientation="vertical"
              size="xl"
              variant="link"
              @update:model-value="openMenuPage($event as string)"
            />
          </div>

          <div class="w-full max-h-170"><NuxtPage /></div>
        </div>
      </UCard>
    </div>

    <UModal v-model:open="isLogoutModalOpen" title="Вы уверены, что хотите выйти?">
      <template #body>
        <UButton
          class="mr-2"
          color="neutral"
          label="Отмена"
          size="lg"
          variant="outline"
          @click="isLogoutModalOpen = false"
        />
        <UButton color="error" label="Выйти" size="lg" variant="outline" @click="logoutUser" />
      </template>
    </UModal>
  </UApp>
</template>
