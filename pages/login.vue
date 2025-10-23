<script setup lang="ts">
  import type { FormError, FormSubmitEvent } from '@nuxt/ui'

  definePageMeta({ title: 'Вход' })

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

  const toast = useToast()
  async function onSubmit(event: FormSubmitEvent<typeof loginForm>) {
    toast.add({ title: 'Success', description: 'Вы успешно авторизованы', color: 'success' })
    console.log(event.data)
  }
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <h1 class="text-2xl">Вход</h1>

    <UForm class="flex flex-col gap-4" :validate="validate" :state="loginForm" @submit="onSubmit">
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
