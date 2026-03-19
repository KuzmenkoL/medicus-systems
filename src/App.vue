<template>
  <v-app>
    <AppHeader />

    <v-main>
      <SiteHeader @openDialog="dialog = true" />
      <router-view />
    </v-main>

    <!-- Подключаем футер -->
    <AppFooter />

    <!-- Глобальное модальное окно -->
    <v-dialog
  v-model="dialog"
  max-width="500"
  transition="scale-transition"
>
  <v-card class="rounded-xl" elevation="8">
    <v-card-title class="text-h4 font-weight-bold pt-6 pb-2 d-flex align-center">
      <v-icon icon="mdi-file-document-outline" size="36" color="primary" class="mr-3"></v-icon>
      Заказать коммерческое предложение
    </v-card-title>

    <v-card-subtitle class="text-body-1 text-medium-emphasis pb-4 px-6">
      Оставьте свои контакты – мы свяжемся с вами в ближайшее время.
    </v-card-subtitle>

    <v-card-text class="pt-0">
      <v-form ref="form" v-model="valid">
        <v-text-field
          v-model="name"
          label="Имя"
          required
          variant="outlined"
          rounded="lg"
          density="comfortable"
          class="mb-3"
        ></v-text-field>

        <v-text-field
          v-model="phone"
          label="Телефон"
          type="tel"
          required
          variant="outlined"
          rounded="lg"
          density="comfortable"
          class="mb-3"
        ></v-text-field>

        <v-text-field
          v-model="email"
          label="Email"
          type="email"
          required
          variant="outlined"
          rounded="lg"
          density="comfortable"
          class="mb-3"
        ></v-text-field>
      </v-form>
    </v-card-text>

    <v-card-actions class="pb-6 px-6 d-flex justify-center">
      <v-btn
        color="grey-darken-1"
        variant="text"
        @click="dialog = false"
        class="text-none px-8"
        rounded="pill"
      >
        Отмена
      </v-btn>
      <v-btn
        color="primary"
        @click="submitRequest"
        :disabled="!valid"
        class="text-none px-10"
        rounded="pill"
        elevation="2"
      >
        Отправить
      </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import SiteHeader from './components/SiteHeader.vue'
import AppFooter from './components/AppFooter.vue'   // <-- импорт

const dialog = ref(false)
const name = ref('')
const phone = ref('')
const email = ref('')

const valid = ref(false)
const form = ref(null)

const submitRequest = () => {
  console.log('Запрос КП:', { name: name.value, phone: phone.value, email: email.value })
  dialog.value = false
  name.value = ''
  phone.value = ''
  email.value = ''
}
</script>

<style>
body {
  margin: 0;
  font-family: sans-serif;
}
</style>