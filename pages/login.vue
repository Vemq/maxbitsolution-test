<script setup lang="ts">
  import type { FetchError } from 'ofetch'
  import type { FormError } from '@nuxt/ui'

  definePageMeta({ title: 'Вход' })

  const toast = useToast()
  const auth = useAuth()

  const loginForm = reactive({
    login: '',
    password: '',
  })

  const validate = (state: typeof loginForm): FormError[] => {
    const errors = []

    if (!state.login) {
      errors.push({ name: 'login', message: 'Укажите логин' })
    }

    if (!state.password) {
      errors.push({ name: 'password', message: 'Укажите пароль' })
    }

    return errors
  }

  async function login() {
    try {
      await auth.login(loginForm.login, loginForm.password)
      toast.add({ title: 'Вы успешно авторизованы', color: 'success' })
      navigateTo({ path: '/bookings' })
    } catch (error) {
      const loginError = error as FetchError
      toast.add({ title: 'Не удалось авторизоваться', description: loginError.data.message, color: 'error' })
    }
  }
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <h1 class="text-2xl">Вход</h1>

    <UForm class="flex flex-col gap-4" :validate="validate" :state="loginForm" @submit="login">
      <UFormField class="h-20" label="Логин" name="login">
        <UInput v-model="loginForm.login" placeholder="Введите логин" size="xl" />
      </UFormField>

      <UFormField class="h-20" label="Пароль" name="password">
        <UInput v-model="loginForm.password" placeholder="Введите пароль" size="xl" type="password" />
      </UFormField>

      <UButton class="place-self-center" type="submit" label="Войти" variant="outline" />
    </UForm>

    <p>Если у вас нет аккаунта, <ULink to="/registration">зарегистрируйтесь</ULink></p>
  </div>
</template>
