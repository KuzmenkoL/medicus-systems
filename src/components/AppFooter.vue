<template>
  <v-footer class="app-footer" padless>
    <v-container>
      <v-row>
        <!-- Колонка 1: Реквизиты компании -->
        <v-col cols="12" md="4">
          <div class="footer-title">РЕКВИЗИТЫ КОМПАНИИ</div>
          <div class="footer-text">ООО «Медицинский интегратор»</div>
          <div class="footer-text">г. Новосибирск</div>
          <div class="footer-text">т. +7 383 363 37 15</div>
          <div class="footer-email">sales@medintegrator.com</div>
        </v-col>

        <!-- Колонка 2: Меню -->
        <v-col cols="12" md="4">
          <div class="footer-title">МЕНЮ</div>
          <v-list dense class="footer-menu">
            <v-list-item
              v-for="item in menuItems"
              :key="item.to"
              :to="item.to"
              class="footer-menu-item"
            >
              <v-list-item-title>{{ item.text }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-col>

        <!-- Колонка 3: Контакты и реквизиты -->
        <v-col cols="12" md="4">
          <div class="footer-title">КОНТАКТЫ</div>
          <div class="footer-text">8 383 363 3715</div>
          <div class="footer-text">info@medintegrator.com</div>
          <div class="footer-requisites">
            <div>ОГРН 1115476031296</div>
            <div>КПП 543301001</div>
            <div>ИНН 540253613</div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue'

const menuItems = ref([
  { to: '/', text: 'На главную' },
  { to: '/about', text: 'О компании' },
  { to: '/contacts', text: 'Контакты' },
  { to: '/service', text: 'Сервис-центр' }
])
</script>

<style scoped>
.app-footer {
  background-color: #2c3e50;
  color: #ecf0f1;
  padding: 16px 0;           /* было 32px 0 — уменьшили */
  margin-top: 20px;          /* было 40px — по желанию можно меньше или 0 */
  border-top: 1px solid #34495e;
}

.footer-title {
  font-weight: 600;
  font-size: 0.95rem;        /* чуть уменьшили */
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;        /* было 16px */
  color: #b0c4de;
}

.footer-text {
  font-size: 0.85rem;        /* было 0.9rem */
  line-height: 1.4;          /* было 1.6 — уменьшили межстрочный интервал */
  color: #ddd;
}

.footer-email {
  margin-top: 8px;           /* было 12px */
  font-size: 0.85rem;
  color: #4a90e2;
}

.footer-menu-item {
  min-height: 24px;          /* было 32px */
  padding: 0;
  color: #ddd !important;
  font-size: 0.85rem;
}

.footer-requisites {
  margin-top: 8px;           /* было 16px */
  font-size: 0.75rem;        /* было 0.8rem */
  color: #aaa;
}

.footer-menu {
  background: transparent !important;
}

.footer-menu :deep(.v-list-item) {
  background: transparent !important;
}

.footer-menu-item {
  min-height: 24px;
  padding: 0;
  color: #ddd !important;
  font-size: 0.85rem;
}

.footer-menu-item:hover {
  color: #4a90e2 !important;
  background: transparent;
}

/* Адаптивность */
@media (max-width: 960px) {
  .app-footer {
    padding: 24px 0;
  }
  .footer-title {
    margin-top: 24px;
  }
  .footer-title:first-of-type {
    margin-top: 0;
  }
}
</style>