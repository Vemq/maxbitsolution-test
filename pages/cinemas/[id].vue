<script setup lang="ts">
  import type { Cinema } from '@/types/types'

  definePageMeta({ title: 'Кинотеатр' })

  const route = useRoute()
  const cinemaApi = useCinemaApi()

  const cinemaId = Number(route.params.id)

  const { data: cinemaSessions } = useAsyncData(
    `cinema-sessions-${cinemaId}`,
    () => cinemaApi.getSessionsByCinema(cinemaId),
    { default: () => [] }
  )

  const cinemas = useState<Cinema[]>('cinemas')

  const cinema = computed(() => cinemas.value.find((cinema) => cinema.id === cinemaId))
</script>

<template>
  <div v-if="cinema" class="flex flex-col gap-4 px-4">
    <h1 class="text-center text-2xl">{{ cinema.name }}</h1>

    <USeparator class="my-2" />

    <SessionsList class="max-h-150 overflow-y-auto" :sessions="cinemaSessions" mode="cinema" />
  </div>
</template>
