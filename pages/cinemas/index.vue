<script setup lang="ts">
  import { h, resolveComponent } from 'vue'
  import type { TableColumn } from '@nuxt/ui'

  const cinemaApi = useCinemaApi()

  const { data: cinemas } = await useAsyncData(
    'cinemas',
    () => {
      console.log('Запрос к API /cinemas...')

      return cinemaApi.getCinemas()
    },
    { default: () => [] }
  )

  const UButton = resolveComponent('UButton')

  const columns: TableColumn<(typeof cinemas.value)[number]>[] = [
    {
      accessorKey: 'name',
      header: 'Кинотеатр',
      meta: {
        class: {
          td: 'text-inherit',
        },
      },
    },
    {
      accessorKey: 'address',
      header: 'Адрес',
    },
    {
      id: 'sessionActions',
      header: '',
      cell: () =>
        h(UButton, {
          label: 'Посмотреть сеансы',
          variant: 'outline',
        }),
    },
  ]
</script>

<template>
  <div>
    <UTable
      v-if="cinemas"
      class="max-h-150"
      :columns="columns"
      :data="cinemas"
      :ui="{ root: 'min-w-full', th: 'text-muted', td: 'text-base' }"
      sticky
    />
  </div>
</template>
