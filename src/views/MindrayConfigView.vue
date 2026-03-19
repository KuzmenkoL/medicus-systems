<template>
  <div class="mindray-container">
    <!-- Заголовок и введение -->
    <h1 class="page-title">Собери свою конфигурацию</h1>
    <p class="intro-text">
      Теперь можно самим выбрать варианты аппаратов Mindray.<br />
      По вопросам наличия на складе и комплектации вы можете уточнить в форме обратной связи.
    </p>
    <div class="manager-card">
      <p>
        <strong>Ваш региональный менеджер по направлению продукции Mindray</strong><br />
        Василий Федорович<br />
        e-mail: <a href="mailto:vf@med-int-nsk.ru">vf@med-int-nsk.ru</a><br />
        тел.: <a href="tel:+79134545115">+7 (913) 454 51 15</a>
      </p>
    </div>

    <!-- Секция 1: Наркозно-дыхательные аппараты -->
    <h2 class="section-title">Наркозно-дыхательные аппараты</h2>
    <v-row>
      <v-col
        v-for="(device, index) in anesthesiaDevices"
        :key="'anesthesia' + index"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card class="device-card" elevation="2">
          <v-img
            :src="device.image"
            :alt="device.name"
            height="200"
            cover
            class="device-image"
          >
            <template #placeholder>
              <div class="d-flex align-center justify-center fill-height">
                <v-progress-circular indeterminate color="grey-lighten-2" />
              </div>
            </template>
          </v-img>
          <v-card-title class="device-name">{{ device.name }}</v-card-title>
          <v-card-text class="device-description">
            {{ device.description }}
          </v-card-text>
          <v-card-actions>
            <v-btn
              color="primary"
              block
              rounded
              @click="goToConfig(device.id)"
            >
              Собрать
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Секция 2: Аппараты УЗИ -->
    <h2 class="section-title">Аппараты УЗИ</h2>
    <v-row>
      <v-col
        v-for="(device, index) in ultrasoundDevices"
        :key="'ultrasound' + index"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card class="device-card" elevation="2">
          <v-img
            :src="device.image"
            :alt="device.name"
            height="200"
            cover
            class="device-image"
          >
            <template #placeholder>
              <div class="d-flex align-center justify-center fill-height">
                <v-progress-circular indeterminate color="grey-lighten-2" />
              </div>
            </template>
          </v-img>
          <v-card-title class="device-name">{{ device.name }}</v-card-title>
          <v-card-text class="device-description">
            {{ device.description }}
          </v-card-text>
          <v-card-actions>
            <v-btn
              color="primary"
              block
              rounded
              @click="goToConfig(device.id)"
            >
              Собрать
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { anesthesiaDevices, ultrasoundDevices } from '@/data/mindrayDevices'

const router = useRouter()

const goToConfig = (id) => {
  router.push(`/mindray/config/${id}`)
}
</script>

<style scoped>
.mindray-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.page-title {
  font-size: 2.2rem;
  color: #333;
  margin-bottom: 16px;
  font-weight: 500;
  text-align: center;
}

.intro-text {
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: center;
  color: #666;
  margin-bottom: 24px;
}

.manager-card {
  background-color: #f9f9f9;
  border-left: 4px solid #4a90e2;
  padding: 20px 24px;
  border-radius: 8px;
  margin-bottom: 40px;
  font-size: 1rem;
  line-height: 1.6;
  color: #444;
}

.manager-card a {
  color: #4a90e2;
  text-decoration: none;
}

.manager-card a:hover {
  text-decoration: underline;
}

.section-title {
  font-size: 1.8rem;
  font-weight: 500;
  color: #444;
  margin: 40px 0 24px 0;
  border-left: 4px solid #4a90e2;
  padding-left: 16px;
}

.device-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s;
}

.device-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1) !important;
}

.device-image {
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  background-color: #f0f0f0;
}

.device-name {
  font-weight: 600;
  font-size: 1.2rem;
  color: #333;
  padding-bottom: 8px;
}

.device-description {
  flex: 1;
  font-size: 0.9rem;
  color: #555;
  line-height: 1.5;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  line-clamp: 5;
  -webkit-box-orient: vertical;
}

@media (max-width: 600px) {
  .mindray-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .page-title {
    font-size: 1.8rem;
  }
  .intro-text {
    font-size: 1rem;
  }
  .section-title {
    font-size: 1.5rem;
  }
}
</style>