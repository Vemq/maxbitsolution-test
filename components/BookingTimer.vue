<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue'

  const props = defineProps<{
    bookedAt: string
    timeLimitSec: number
  }>()

  const emit = defineEmits(['timerEnded'])

  const endDate = new Date(new Date(props.bookedAt).getTime() + props.timeLimitSec * 1000)

  const timeLeft = ref(endDate.getTime() - new Date().getTime())
  const timer = ref<ReturnType<typeof setInterval>>()

  const hours = computed(() => Math.floor(timeLeft.value / 1000 / 60 / 60))
  const minutes = computed(() => Math.floor((timeLeft.value / 1000 / 60) % 60))
  const seconds = computed(() => Math.floor((timeLeft.value / 1000) % 60))

  function updateTimer() {
    timeLeft.value = endDate.getTime() - new Date().getTime()

    if (timeLeft.value <= 0) {
      clearInterval(timer.value)
      emit('timerEnded')
    }
  }

  onMounted(() => {
    timer.value = setInterval(updateTimer, 1000)
  })

  onUnmounted(() => clearInterval(timer.value))
</script>

<template>
  <div>
    Осталось <span v-if="hours">{{ hours.toString().padStart(2, '0') }}:</span>
    <span>{{ minutes.toString().padStart(2, '0') }}:</span>
    <span>{{ seconds.toString().padStart(2, '0') }}</span>
  </div>
</template>
