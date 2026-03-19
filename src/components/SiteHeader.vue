<template>
  <div class="site-header">
    <!-- Левая колонка: логотип + поиск -->
    <div class="left-content">
      <router-link to="/" class="logo-link">
        <img :src="logo" alt="Медикус Системс" class="logo" />
      </router-link>
      <div class="search-wrapper">
        <v-text-field
          variant="outlined"
          placeholder="Поиск..."
          hide-details
          prepend-inner-icon="mdi-magnify"
          class="search-field"
          rounded="pill"
          density="comfortable"
        ></v-text-field>
        <v-btn color="primary" class="search-btn wide-btn" rounded>
          Найти
        </v-btn>
      </div>
    </div>

    <!-- Правая колонка: контакты и кнопка -->
    <div class="right-content">
      <div class="contacts-row">
        <div class="contact-item">
          <v-icon icon="mdi-phone" class="contact-icon" />
          <span>+7 (123) 456-78-90</span>
        </div>
        <div class="contact-item">
          <v-icon icon="mdi-email" class="contact-icon" />
          <span>info@medicus-systems.ru</span>
        </div>
      </div>
      <v-btn
        @click="$emit('openDialog')"
        color="grey-darken-1"
        class="mt-2 request-btn"
        rounded
        variant="text"
      >
        Запросить КП
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import logo from '@/assets/logo.png'
</script>

<style scoped>
.site-header {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;   /* выравнивание по верхнему краю */
  padding: 32px 0;
  padding-right: 20px;
}

.left-content {
  flex: 1;                   /* занимает доступное пространство */
  margin-right: 16px;
  display: flex;
  flex-direction: column;    /* логотип над поиском */
  align-items: flex-start;   /* содержимое прижато к левому краю */
}

.logo-link {
  display: inline-block;
  line-height: 0;
  margin-bottom: 16px;       /* отступ между логотипом и поиском */
}

.logo {
  width: 200px;
  height: auto;
  display: block;
}

.search-wrapper {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;               /* занимает всю ширину левой колонки */
}

.search-field {
  flex: 1;                   /* поле растягивается на всё свободное место */
  font-size: 1.1rem;
}

.search-field :deep(.v-field__prepend-inner i) {
  font-size: 1.4rem !important;
}

.wide-btn {
  padding-left: 32px !important;
  padding-right: 32px !important;
  min-width: 120px;
  font-size: 1.1rem;
  height: 48px;
  flex-shrink: 0;             /* кнопка не сжимается */
}

.right-content {
  display: flex;
  flex-direction: column;
  align-items: flex-end;  
  font-size: 1.1rem;
  flex-shrink: 0;
}

.contacts-row {
  display: flex;
  flex-direction: row;
  gap: 16px;
  margin-bottom: 8px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.4;
  color: #555;
}

.contact-icon {
  font-size: 1.4rem;
  color: #555;
}

.request-btn {
  font-size: 0.95rem;
  padding: 6px 20px;
  text-transform: none;
  font-weight: 500;
}

@media (max-width: 768px) {
  .site-header {
    flex-direction: column;
    align-items: stretch;
    padding-right: 0;
  }
  .left-content {
    margin-right: 0;
    width: 100%;
  }
  .search-wrapper {
    width: 100%;
  }
  .right-content {
    align-items: flex-start;
    margin-top: 20px;
    width: 100%;
  }
  .contacts-row {
    gap: 20px;
  }
}
</style>