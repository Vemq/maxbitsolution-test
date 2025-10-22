<script setup lang="ts">
  import { h, resolveComponent } from 'vue'

  import type { TableColumn } from '@nuxt/ui'
  import type { Cinema } from '@/types/types'

  const UButton = resolveComponent('UButton')
  const cinemas = useState<Cinema[]>('cinemas')

  const columns: TableColumn<Cinema>[] = [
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
