<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const route = useRoute()
  const cinemaApi = useCinemaApi()
  const { isAuthenticated, logout } = useAuth()

  const { data: moviesData } = await useAsyncData('movies', () => cinemaApi.getMovies(), { default: () => [] })
  const { data: cinemasData } = await useAsyncData('cinemas', () => cinemaApi.getCinemas(), { default: () => [] })

  useState('movies', () => moviesData.value)
  useState('cinemas', () => cinemasData.value)

  const isLogoutModalOpen = ref(false)

  const menuItems = computed<TabsItem[]>(() => {
    const items = [
      { label: 'Фильмы', value: '/movies' },
      { label: 'Кинотеатры', value: '/cinemas' },
      { label: 'Мои билеты', value: '/tickets' },
      isAuthenticated.value ? { label: 'Выход', value: 'logout' } : { label: 'Вход', value: '/login' },
    ]

    return items
  })

  const activeMenuItem = computed({
    get: () => route.path,
    set: (item) => {
      if (item === 'logout') {
        isLogoutModalOpen.value = true
      } else {
        navigateTo({ path: item })
      }
    },
  })

  function logoutUser() {
    logout()
    isLogoutModalOpen.value = false

    if (route.path === '/tickets') {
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
