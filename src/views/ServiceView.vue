<template>
  <div class="service-container">
    <h1 class="page-title">Сервис медицинского оборудования</h1>

    <!-- Блок "Почему мы?" -->
    <section class="why-section">
      <h2 class="section-title">Почему стоит обратиться в наш сервис по ремонту медицинской техники?</h2>
      <p class="description">
        У нас имеется всё необходимое для проведения качественного ремонта, своевременной диагностики и решения любых других проблем, которые возникают в процессе эксплуатации оборудования.
      </p>
    </section>

    <!-- Блок "Наши услуги" -->
    <section class="services-section">
      <h2 class="section-title">Наши услуги</h2>
      <v-row>
        <v-col
          v-for="(service, index) in servicesList"
          :key="index"
          cols="12"
          md="6"
        >
          <div class="service-item">
            <v-icon
              icon="mdi-check-circle-outline"
              color="primary"
              class="service-icon"
            />
            <span class="service-text">{{ service }}</span>
          </div>
        </v-col>
      </v-row>
    </section>
  </div>
</template>

<script setup>
const servicesList = [
  'Установка и ввод в эксплуатацию медицинского оборудования',
  'Обучение медицинского персонала по эксплуатации оборудования',
  'Гарантийное и послегарантийное техническое обслуживание изделий медицинской техники',
  'Организация комплексного технического обслуживания медицинской техники',
  'Поставка запасных частей, принадлежностей, расходных материалов для медицинской техники и медицинского оборудования',
  'Предоставление подменного оборудования на время ремонта'
]
</script>

<style scoped>
.service-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.page-title {
  font-size: 2.2rem;
  color: #333;
  margin-bottom: 32px;
  font-weight: 500;
  text-align: center;
}

.section-title {
  font-size: 1.6rem;
  font-weight: 500;
  color: #444;
  margin: 40px 0 24px 0;
  border-left: 4px solid #4a90e2;
  padding-left: 16px;
}

.description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #666;
  margin-bottom: 32px;
  background-color: #f9f9f9;
  padding: 24px;
  border-radius: 8px;
  border-left: 4px solid #777;
}

.services-section {
  margin-top: 32px;
}

.service-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.service-item:hover {
  background-color: #f5f5f5;
}

.service-icon {
  flex-shrink: 0;
  margin-top: 2px;
  font-size: 1.4rem;
}

.service-text {
  font-size: 1rem;
  line-height: 1.5;
  color: #555;
}

@media (max-width: 600px) {
  .service-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .page-title {
    font-size: 1.8rem;
  }
  .section-title {
    font-size: 1.4rem;
  }
  .description {
    font-size: 1rem;
    padding: 16px;
  }
  .service-text {
    font-size: 0.95rem;
  }
}
</style>