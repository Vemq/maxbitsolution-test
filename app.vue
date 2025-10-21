<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const route = useRoute()
  const router = useRouter()

  const tabs = ref<TabsItem[]>([
    { label: 'Фильмы / Главная', value: 'movies' },
    { label: 'Кинотеатры', value: 'cinemas' },
    { label: 'Мои билеты', value: 'tickets' },
    { label: 'Вход', value: 'login' },
  ])

  const activeTab = computed({
    get() {
      return (route.path as string) || 'movies'
    },
    set(tab) {
      router.push({ path: tab })
    },
  })
</script>

<template>
  <UCard class="app p-10 mx-auto mt-10" variant="subtle">
    <template #header> {{ activeTab }} </template>

    <div class="flex">
      <div class="w-50">
        <UTabs
          v-model="activeTab"
          :content="false"
          :items="tabs"
          color="secondary"
          orientation="vertical"
          size="xl"
          variant="link"
        />
      </div>

      <div><NuxtPage /></div>
    </div>
  </UCard>
</template>

<style scoped>
  .app {
    max-width: 1024px;
    height: 768px;
  }
</style>
