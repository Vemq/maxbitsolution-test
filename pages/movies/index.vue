<script setup lang="ts">
  import { h, resolveComponent } from 'vue'

  import type { TableColumn } from '@nuxt/ui'
  import type { Movie } from '@/types/types'

  definePageMeta({ title: 'Фтльмы' })

  const config = useRuntimeConfig()
  const UButton = resolveComponent('UButton')

  const movies = useState<Movie[]>('movies')

  const columns: TableColumn<Movie>[] = [
    {
      id: 'posterImage',
      header: '',
      cell: ({ row }) =>
        h('img', {
          src: `${config.public.apiBase}${row.original.posterImage}`,
          alt: 'Обложка',
          class: 'w-10 h-10 rounded object-cover',
        }),
    },
    {
      accessorKey: 'title',
      header: '',
      meta: {
        class: {
          td: 'whitespace-pre-line w-60 text-inherit',
        },
      },
    },
    {
      accessorKey: 'lengthMinutes',
      header: '',
      cell: ({ row }) =>
        `${Math.floor(row.original.lengthMinutes / 60)}:${(row.original.lengthMinutes % 60).toString().padStart(2, '0')}`,
      meta: {
        class: {
          th: 'text-center w-50',
          td: 'text-center w-20',
        },
      },
    },
    {
      accessorKey: 'rating',
      header: '',
      meta: {
        class: {
          th: 'text-center w-50',
          td: 'text-center w-20',
        },
      },
    },
    {
      id: 'sessionActions',
      header: '',
      cell: ({ row }) =>
        h(UButton, {
          label: 'Посмотреть сеансы',
          variant: 'outline',
          onClick: () => navigateTo(`/movies/${row.original.id}`),
        }),
    },
  ]
</script>

<template>
  <div>
    <p class="flex gap-4 justify-center text-muted text-sm">
      <span>Название</span> <span>Продолжительность</span> <span>Рейтинг</span>
    </p>
    <UTable
      v-if="movies"
      :columns="columns"
      :data="movies"
      :ui="{ root: 'min-w-full', thead: 'hidden', td: 'empty:p-0 text-base' }"
      sticky
    />
  </div>
</template>
