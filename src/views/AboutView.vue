<template>
  <div class="about-container">
    <p class="intro-text">
      Наша компания также предлагает комплексные услуги по реализации проектов в Здравоохранении:
    </p>

    <v-row class="services-list">
      <v-col cols="12" md="6" v-for="(item, index) in services" :key="index">
        <div class="service-item">
          <v-icon icon="mdi-check" size="small" color="grey-darken-1" class="check-icon" />
          <span class="service-text">{{ item }}</span>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
const services = [
  'Анализ рынка мед услуг на заданной территории',
  'Консалтинг с привлечением ведущих экспертов в конкретной области здравоохранения',
  'Подбор оборудования в соответствии со стандартами оснащения',
  'Расстановка медицинского оборудования',
  'Соблюдение эргономики пространства',
  'Взаимодействие со смежными разделами проектирования (ОВ, ВиК и т.д.)',
  'Разработка технического и функционального задания к медицинскому оборудованию',
  'Всесторонний анализ производителей оборудования по основным параметрам, включая цену, стоимость владения, инновационность, соответствие концепции центра, гарантийные условия и т.д.',
  'Составление оптимальной логистической цепочки поставок оборудования и контроль ее реализации, в случае необходимости – хранение на складе, такелажные работы и т.д.'
]
</script>

<style scoped>
.about-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.intro-text {
  font-size: 1.4rem;        /* уменьшенный размер */
  line-height: 1.6;
  text-align: center;
  margin-bottom: 32px;
  color: #777;               /* более светлый серый */
  font-weight: 500;
}

.services-list {
  margin-top: 16px;
}

.service-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
  padding-right: 8px;
}

.check-icon {
  flex-shrink: 0;
  margin-top: 2px;
  color: #757575;
}

.service-text {
  font-size: 1rem;
  line-height: 1.5;
  color: #555;
  word-break: break-word;
}

@media (max-width: 600px) {
  .about-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .intro-text {
    font-size: 0.85rem;     /* чуть меньше на мобильных */
  }
  .service-text {
    font-size: 0.85rem;
  }
}
</style>