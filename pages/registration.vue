<script setup lang="ts">
  import type { FetchError } from 'ofetch'
  import type { FormError } from '@nuxt/ui'

  definePageMeta({ title: 'Регистрация' })

  const toast = useToast()
  const auth = useAuth()

  const registrationForm = reactive({
    login: '',
    password: '',
    passwordConfirm: '',
  })

  function validate(state: typeof registrationForm): FormError[] {
    const validSymbolsRegex = /^[\p{L}\d_]+$/u

    const errors = []

    if (state.login.length < 8) {
      errors.push({ name: 'login', message: 'Логин должен быть минимум 8 символов' })
    }

    if (!validSymbolsRegex.test(state.login)) {
      errors.push({ name: 'login', message: 'Логин может содержать только буквы и цифры' })
    }

    if (!validSymbolsRegex.test(state.password)) {
      errors.push({ name: 'password', message: 'Пароль может содержать только буквы и цифры' })
    }

    if (state.password.length < 8) {
      errors.push({ name: 'password', message: 'Пароль должен быть минимум 8 символов' })
    }

    if (!/[A-ZА-Я]/.test(state.password) || !/\d/.test(state.password)) {
      errors.push({ name: 'password', message: 'Пароль должен содержать минимум одну заглавную букву и цифру' })
    }

    if (state.password !== state.passwordConfirm) {
      errors.push({ name: 'passwordConfirm', message: 'Пароли должны совпадать' })
    }

    return errors
  }

  async function submitRegistrationForm() {
    try {
      await auth.register(registrationForm.login, registrationForm.password)
      toast.add({
        title: 'Успешная регистрация',
        description: 'Вы теперь можете войти, используя свой логин и пароль',
        color: 'success',
      })
      navigateTo({ path: '/login' })
    } catch (error) {
      const registerError = error as FetchError
      toast.add({
        title: 'Не удалось зарегистрироваться',
        description: registerError.data.message,
        color: 'error',
      })
    }
  }
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <h1 class="text-2xl">Регистрация</h1>

    <UForm class="flex flex-col gap-4" :validate="validate" :state="registrationForm" @submit="submitRegistrationForm">
      <UFormField class="h-20" label="Логин" name="login" :ui="{ error: 'text-sm absolute w-110' }">
        <UInput v-model="registrationForm.login" placeholder="Введите логин" size="xl" />
      </UFormField>

      <UFormField class="h-20" label="Пароль" name="password" :ui="{ error: 'text-sm absolute w-110' }">
        <UInput v-model="registrationForm.password" placeholder="Введите пароль" size="xl" type="password" />
      </UFormField>

      <UFormField class="h-20" label="Пароль еще раз" name="passwordConfirm" :ui="{ error: 'text-sm absolute w-110' }">
        <UInput v-model="registrationForm.passwordConfirm" placeholder="Повторите пароль" size="xl" type="password" />
      </UFormField>

      <UButton class="place-self-center" type="submit" label="Зарегистрироваться" variant="outline" />
    </UForm>

    <p>Если вы уже зарегистрированы, <ULink to="/login">войдите</ULink></p>
  </div>
</template>
