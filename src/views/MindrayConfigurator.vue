<template>
  <div class="configurator-container" v-if="device">
    <h1 class="device-title">{{ device.name }}</h1>
    <v-img :src="device.image" height="300" contain class="device-image"></v-img>
    <p class="full-description">{{ device.fullDescription || device.description }}</p>

    <!-- Форма для наркозно-дыхательных аппаратов (радио‑кнопки) -->
    <v-form ref="form" v-model="valid" v-if="isAnesthesiaDevice">
      <!-- Вид аппарата -->
      <v-radio-group v-model="config.type" label="Вид аппарата" class="option-group">
        <v-radio label="Стандартный вариант" value="standard"></v-radio>
        <v-radio label="Со встроенным компрессором" value="with_compressor"></v-radio>
      </v-radio-group>

      <!-- Газовое исполнение -->
      <v-radio-group v-model="config.gas" label="Выберите газовое исполнение" class="option-group">
        <v-radio label="Двухгазовое исполнение O2 & N2O" value="O2_N2O"></v-radio>
        <v-radio label="Двухгазовое исполнение O2 & Air" value="O2_Air"></v-radio>
        <v-radio label="Трёхгазовое исполнение O2 & N2O & Air" value="O2_N2O_Air"></v-radio>
      </v-radio-group>

      <!-- Шланги высокого давления -->
      <v-radio-group v-model="config.hoses" label="Выберите шланги высокого давления" class="option-group">
        <v-radio label="Шланги высокого давления O2 & N2O" value="hoses_O2_N2O"></v-radio>
        <v-radio label="Шланги высокого давления O2 & Air" value="hoses_O2_Air"></v-radio>
        <v-radio label="Шланги высокого давления O2 & N2O & Air" value="hoses_O2_N2O_Air"></v-radio>
      </v-radio-group>

      <!-- Привод -->
      <v-radio-group v-model="config.drive" label="Выберите привод" class="option-group">
        <v-radio label="Привод вентилятора Air (сжатый воздух)" value="drive_air"></v-radio>
        <v-radio label="Привод вентилятора O2 (кислород)" value="drive_o2"></v-radio>
        <v-radio label="Привод от встроенного компрессора (если выбран аппарат со встроенным компрессором)" value="drive_compressor"></v-radio>
      </v-radio-group>

      <!-- Дыхательный контур -->
      <v-radio-group v-model="config.circuit" label="Выберите дыхательный контур" class="option-group">
        <v-radio label="PSU Дыхательный контур (с держателем дыхательного мешка, с системой подогрева, без системы bypass)" value="circuit_psu_no_bypass"></v-radio>
        <v-radio label="PSU Дыхательный контур (с держателем дыхательного мешка, с системой подогрева, с системой bypass)" value="circuit_psu_bypass"></v-radio>
        <v-radio label="Дыхательный контур Pre-Pack (с держателем дыхательного мешка, с системой подогрева, с системой bypass)" value="circuit_prepack"></v-radio>
      </v-radio-group>

      <!-- Крепление испарителей -->
      <v-radio-group v-model="config.vaporizerMount" label="Выберите крепление испарителей" class="option-group">
        <v-radio label="Для установки 2-х испарителей (Selectatec)" value="mount_2_selectatec"></v-radio>
        <v-radio label="Для установки 1-го испарителя (Selectatec)" value="mount_1_selectatec"></v-radio>
        <v-radio label="Установка 2-х испарителей (plug-in)" value="mount_2_plug"></v-radio>
      </v-radio-group>

      <!-- Наборы дыхательных контуров -->
      <v-radio-group v-model="config.circuitSets" label="Наборы дыхательных контуров" class="option-group">
        <v-radio label="Набор дыхательного контура, одноразовый, для взрослых" value="set_disposable_adult"></v-radio>
        <v-radio label="Набор дыхательного контура, одноразовый, для детей" value="set_disposable_child"></v-radio>
        <v-radio label="Многоразовый дыхательный контур, для взрослых" value="set_reusable_adult"></v-radio>
        <v-radio label="Многоразовый дыхательный контур, для детей" value="set_reusable_child"></v-radio>
      </v-radio-group>

      <!-- Система эвакуации газовой смеси -->
      <v-radio-group v-model="config.evacuation" label="Выберите систему эвакуации газовой смеси" class="option-group">
        <v-radio label="Система пассивной эвакуации газовой смеси" value="evac_passive"></v-radio>
        <v-radio label="Система активной эвакуации (высокий поток и низкое сопротивление) (75-105 л/мин)" value="evac_active_high"></v-radio>
        <v-radio label="Система активной эвакуации (низкий поток и высокое сопротивление) (25-50 л/мин)" value="evac_active_low"></v-radio>
      </v-radio-group>

      <!-- Испаритель -->
      <v-radio-group v-model="config.vaporizer" label="Выберите испаритель" class="option-group">
        <v-radio label="V60 Испаритель для Галотана (Key-Fill), с адаптером Key-Fill" value="vap_halothane_key"></v-radio>
        <v-radio label="V60 Испаритель для Галотана (Pour-Fill)" value="vap_halothane_pour"></v-radio>
        <v-radio label="V60 Испаритель для Изофлурана (Key-Fill), с адаптером Key-Fill" value="vap_iso_key"></v-radio>
        <v-radio label="V60 Испаритель для Изофлурана (Pour-Fill)" value="vap_iso_pour"></v-radio>
        <v-radio label="V60 Испаритель для Севофлурана (Key-Fill), с адаптером Key-Fill" value="vap_sevo_key"></v-radio>
        <v-radio label="V60 Испаритель для Севофлурана (Pour-Fill)" value="vap_sevo_pour"></v-radio>
        <v-radio label="V60 Испаритель для Севофлурана (Quick Fill)" value="vap_sevo_quick"></v-radio>
      </v-radio-group>

      <!-- Контактные данные -->
      <v-text-field v-model="config.email" label="Ваша почта" required variant="outlined" class="mt-4"></v-text-field>
      <v-text-field v-model="config.org" label="Организация, ИНН" required variant="outlined"></v-text-field>
      <v-text-field v-model="config.phone" label="Ваш телефон" required variant="outlined"></v-text-field>

      <v-btn color="primary" size="large" @click="submitOrder" :disabled="!valid" block class="mt-4">
        Заказать
      </v-btn>
    </v-form>

    <!-- Форма для УЗИ-аппаратов (чекбоксы, динамически из device.options) -->
    <v-form ref="form" v-model="valid" v-else-if="isUltrasoundDevice">
      <template v-if="device.options">
        <!-- Секция датчиков, если есть -->
         <div v-if="device.options.probes && device.options.probes.length" class="option-group">
  <h3 class="group-label">Выберите датчик</h3>
  <div class="checkbox-grid">
    <v-checkbox
      v-for="item in device.options.probes"
      :key="item.value"
      :label="item.label"
      :value="item.value"
      v-model="config.probes"
    ></v-checkbox>
  </div>
</div>

        <!-- Секция ПО, если есть -->
        <div v-if="device.options.software && device.options.software.length" class="option-group">
    <h3 class="group-label">Выберите ПО</h3>
    <div class="checkbox-grid">
        <v-checkbox
      v-for="item in device.options.software"
      :key="item.value"
      :label="item.label"
      :value="item.value"
      v-model="config.software"
    ></v-checkbox>
    </div> 
  </div>

        <!-- Секция аппаратных опций, если есть -->
        <div v-if="device.options.hardware && device.options.hardware.length" class="option-group">
    <h3 class="group-label">Выберите аппаратные опции</h3>
    <div class="checkbox-grid">
        <v-checkbox
      v-for="item in device.options.hardware"
      :key="item.value"
      :label="item.label"
      :value="item.value"
      v-model="config.hardware"
    ></v-checkbox>
    </div>  
  </div>

        <!-- Контактные данные -->
        <v-text-field v-model="config.email" label="Ваша почта" required variant="outlined" class="mt-4"></v-text-field>
        <v-text-field v-model="config.org" label="Организация, ИНН" required variant="outlined"></v-text-field>
        <v-text-field v-model="config.phone" label="Ваш телефон" required variant="outlined"></v-text-field>

        <v-btn color="primary" size="large" @click="submitOrder" :disabled="!valid" block class="mt-4">
          Заказать
        </v-btn>
      </template>

      <!-- Если у устройства нет options (ещё не настроен конфигуратор) -->
      <div v-else class="text-center pa-4">
        <p class="text-body-1">Для данного оборудования конфигуратор находится в разработке. Пожалуйста, воспользуйтесь формой обратной связи.</p>
        <v-btn color="primary" @click="$emit('openDialog')">Запросить КП</v-btn>
      </div>
    </v-form>

    <!-- Если категория не определена (например, ошибка) -->
    <div v-else class="text-center pa-4">
      <p class="text-body-1">Тип оборудования не поддерживается.</p>
    </div>
  </div>

  <!-- Загрузка, пока устройство не получено -->
  <div v-else class="text-center pa-4">
    <v-progress-circular indeterminate color="primary"></v-progress-circular>
    <p>Загрузка...</p>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { anesthesiaDevices, ultrasoundDevices } from '@/data/mindrayDevices'

const route = useRoute()
const device = ref(null)
const valid = ref(false)
const form = ref(null)

// Объект конфигурации, включая поля для УЗИ
const config = ref({
  // Для наркозных аппаратов (радио)
  type: '',
  gas: '',
  hoses: '',
  drive: '',
  circuit: '',
  vaporizerMount: '',
  circuitSets: '',
  evacuation: '',
  vaporizer: '',
  // Для УЗИ (чекбоксы)
  probes: [],
  software: [],
  hardware: [],
  // Общие поля
  email: '',
  org: '',
  phone: ''
})

onMounted(() => {
  const id = route.params.id
  const allDevices = [...anesthesiaDevices, ...ultrasoundDevices]
  device.value = allDevices.find(d => d.id === id)
})

const isAnesthesiaDevice = computed(() => device.value?.category === 'anesthesia')
const isUltrasoundDevice = computed(() => device.value?.category === 'ultrasound')

const submitOrder = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  const orderData = {
    device: device.value.name,
    ...config.value
  }
  console.log('Заказ на конфигурацию:', orderData)
  // Здесь можно отправить данные на сервер

  // Сброс формы (опционально)
  config.value = {
    type: '',
    gas: '',
    hoses: '',
    drive: '',
    circuit: '',
    vaporizerMount: '',
    circuitSets: '',
    evacuation: '',
    vaporizer: '',
    probes: [],
    software: [],
    hardware: [],
    email: '',
    org: '',
    phone: ''
  }
  form.value.resetValidation()
  alert('Заявка отправлена!')
}
</script>

<style scoped>
.configurator-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.device-title {
  font-size: 2.2rem;
  color: #333;
  margin-bottom: 24px;
  font-weight: 500;
  text-align: center;
}

.device-image {
  margin-bottom: 24px;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.full-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #666;
  margin-bottom: 32px;
  padding: 16px;
  background-color: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #4a90e2;
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 4px 16px; /* вертикальный и горизонтальный промежуток */
}


@media (max-width: 600px) {
  .configurator-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .device-title {
    font-size: 1.8rem;
  }
  .full-description {
    font-size: 1rem;
  }
  
}
</style>