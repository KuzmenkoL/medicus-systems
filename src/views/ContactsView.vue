<template>
  <div class="contacts-container">
    <!-- Основные контакты -->
    <section class="contact-section">
      <h2 class="section-title">Наши контакты</h2>
      <div class="contact-info">
        <p><strong>р.п. Кольцово, Новосибирская область</strong><br>ул. Технопарковая 8, офис 75</p>
        <p><strong>Время работы:</strong> с 9:00 до 18:00</p>
        <p><strong>Отдел продаж</strong><br>+7 (383) 363 37 15<br>Эл. почта: olimp-nsk@bk.ru</p>
      </div>
    </section>

    <!-- Блоки продукции и менеджеров (код из предыдущего ответа) -->
    <v-row class="products-row">
      <!-- Первый менеджер (Василий Федорович) -->
      <v-col cols="12" md="6">
        <div class="product-block">
          <h3 class="product-title">Продукция</h3>
          <ul class="product-list">
            <li>Ультразвуковые диагностические системы Mindray</li>
            <li>Мониторы и центральные системы мониторинга BeneVision</li>
            <li>Наркозно-дыхательные аппараты</li>
            <li>Дефибрилляторы-мониторы</li>
            <li>Светодиодные хирургические светильники</li>
            <li>Операционные столы</li>
          </ul>
          <div class="manager-info">
            <p class="manager-role">Ответственный менеджер</p>
            <p class="manager-name">Василий Федорович</p>
            <p class="manager-contact">vf@med-int-nsk.ru</p>
            <p class="manager-contact">+7 (913) 454 51 15</p>
          </div>
        </div>
      </v-col>

      <!-- Второй менеджер (Татьяна Викторовна) -->
      <v-col cols="12" md="6">
        <div class="product-block">
          <h3 class="product-title">Продукция</h3>
          <ul class="product-list">
            <li>Инфузионные насосы и стыковочные станции (АО "НПЗ")</li>
            <li>Флюорографы, Рентгенаппараты "КАРС" (ООО Предприятие "МедТех")</li>
            <li>Автоматический пьезотромбоэластограф (НПТЭГ "МЕДНОРД")</li>
          </ul>
          <div class="manager-info">
            <p class="manager-role">Ответственный менеджер</p>
            <p class="manager-name">Татьяна Викторовна</p>
            <p class="manager-contact">t.med00@yandex.ru</p>
            <p class="manager-contact">+7 (960) 799 20 15</p>
          </div>
        </div>
      </v-col>

      <!-- Третий блок (общие контакты) -->
      <v-col cols="12" md="6">
        <div class="product-block">
          <h3 class="product-title">Продукция</h3>
          <ul class="product-list">
            <li>Система компрессии грудной клетки LUCAS 3</li>
            <li>Интрапульмональный перкуссионер IPV-2C</li>
            <li>Кровать медицинская электрическая SV2 (Stryker)</li>
          </ul>
          <div class="manager-info">
            <p class="manager-contact">olimp-nsk@bk.ru</p>
            <p class="manager-contact">8 (383) 363-37-15</p>
          </div>
        </div>
      </v-col>

      <!-- Четвертый блок (хирургические инструменты) -->
      <v-col cols="12" md="6">
        <div class="product-block">
          <h3 class="product-title">Продукция</h3>
          <ul class="product-list">
            <li>Хирургические инструменты для открытой и малоинвазивной хирургии</li>
          </ul>
          <div class="manager-info">
            <p class="manager-contact">olimp-nsk@bk.ru</p>
            <p class="manager-contact">8 (383) 363-37-15</p>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- === БЛОК С КАРТОЙ (в самом низу) === -->
    <!-- === БЛОК С КАРТОЙ (в самом низу) === -->
<div class="map-section">
  <h2 class="section-title">Как нас найти</h2>
  <div class="map-wrapper">
    <!-- ВСТАВЛЕННЫЙ ВАМИ IFRAME -->
    <iframe 
      src="https://yandex.ru/map-widget/v1/?um=constructor%3A61d9f5f52519cd216213e7627583f21313e3c6bba97b0513478b613924fe7fa0&amp;source=constructor" 
      width="100%" 
      height="400" 
      frameborder="0"
      allowfullscreen="true"
      style="border: 0; border-radius: 8px; display: block;"
      loading="lazy">
    </iframe>
  </div>
</div>
    <!-- ======================== -->
  </div>
</template>

<script setup>
// Компонент без логики
</script>

<style scoped>
.contacts-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.section-title {
  font-size: 1.8rem;
  font-weight: 400;
  color: #444;
  margin-bottom: 24px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 12px;
}

.contact-section {
  margin-bottom: 40px;
}

.contact-info p {
  margin-bottom: 16px;
  line-height: 1.6;
  color: #555;
}

.contact-info strong {
  color: #444;
  font-weight: 500;
}

.products-row {
  margin-top: 16px;
}

.product-block {
  background-color: #fafafa;
  border-radius: 8px;
  padding: 20px;
  height: 100%;
  margin-bottom: 16px;
}

.product-title {
  font-size: 1.2rem;
  font-weight: 500;
  color: #444;
  margin-bottom: 16px;
  border-left: 3px solid #777;
  padding-left: 12px;
}

.product-list {
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
}

.product-list li {
  margin-bottom: 8px;
  padding-left: 20px;
  position: relative;
  line-height: 1.5;
  color: #555;
}

.product-list li::before {
  content: "•";
  color: #777;
  font-size: 1.2rem;
  position: absolute;
  left: 4px;
  top: -4px;
}

.manager-info {
  border-top: 1px dashed #ccc;
  padding-top: 16px;
}

.manager-role {
  font-weight: 500;
  color: #444;
  margin-bottom: 8px;
}

.manager-name {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.manager-contact {
  color: #666;
  margin-bottom: 2px;
  font-size: 0.95rem;
}

/* Стили для секции с картой */
.map-section {
  margin-top: 48px; /* большой отступ сверху, чтобы отделить карту */
}

.map-wrapper {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

/* Адаптивность */
@media (max-width: 600px) {
  .contacts-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .section-title {
    font-size: 1.5rem;
  }
  .product-block {
    padding: 16px;
  }
  .map-wrapper iframe {
    height: 300px; /* чуть меньше на мобильных */
  }
}
</style>