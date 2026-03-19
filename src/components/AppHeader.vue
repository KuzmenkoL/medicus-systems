<template>
  <v-app-bar app color="primary" dark elevation="2">
    <v-container class="d-flex justify-center">
      <template v-for="link in links" :key="link.to">
        <!-- Если это ссылка на каталог, показываем меню -->
        <v-menu
          v-if="link.to === '/catalog'"
          v-model="catalogMenu"
          :close-on-content-click="false"
          open-on-hover
          offset-y
        >
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              variant="text"
              class="mx-1 nav-link"
              :class="{ 'active-link': isCatalogActive }"
            >
              {{ link.text }}
            </v-btn>
          </template>

          <v-list class="catalog-dropdown">
            <v-list-item
              v-for="item in catalogItems"
              :key="item.to"
              :to="item.to"
              @click="catalogMenu = false"
            >
              <v-list-item-title>{{ item.text }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>

        <!-- Для остальных ссылок обычная кнопка -->
        <v-btn
          v-else
          :to="link.to"
          variant="text"
          class="mx-1 nav-link"
          :class="{ 'active-link': $route.path === link.to }"
        >
          {{ link.text }}
        </v-btn>
      </template>
    </v-container>
  </v-app-bar>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

const route = useRoute()
const catalogMenu = ref(false)

// Все пункты меню (как и раньше)
const links = ref([
  { to: '/', text: 'Главная' },
  { to: '/about', text: 'О компании' },
  { to: '/catalog', text: 'Каталог' },
  { to: '/mindray', text: 'Конфигурация MINDRAY' },
  { to: '/service', text: 'Сервис-Центр' },
  { to: '/contacts', text: 'Контакты' },
])

// Подменю для каталога
const catalogItems = [
  { to: '/anesthesiology', text: 'Анестезиология и реанимация' },
  { to: '/ultrasonic', text: 'Ультразвуковая диагностика' },
  { to: '/general-surgery', text: 'Общая хирургия' },
  { to: '/radial-diagnostics', text: 'Лучевая диагностика' },
]

// Подсветка кнопки "Каталог", если текущая страница входит в подменю
const isCatalogActive = computed(() => {
  return catalogItems.some(item => route.path === item.to)
})
</script>

<style scoped>
.nav-link {
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: none;
  font-size: 0.95rem;
  transition: background-color 0.2s ease;
  padding: 8px 12px;
}
.v-btn.active-link {
  background-color: rgba(74, 144, 226, 0.1) !important;
  border-bottom: 2px solid #4a90e2 !important;
}
.catalog-dropdown {
  background-color: white;
  color: black;
  min-width: 220px;
}
.catalog-dropdown .v-list-item {
  color: #333 !important;
}
.catalog-dropdown .v-list-item:hover {
  background-color: #f0f0f0 !important;
}
</style>