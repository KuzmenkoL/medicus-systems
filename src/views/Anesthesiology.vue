<template>
  <div class="anesthesiology-container">
    <h1 class="page-title">Анестезиология и реанимация</h1>
    <div class="products-grid">
      <v-btn
        v-for="product in products"
        :key="product"
        color="primary"
        variant="outlined"
        rounded
        class="product-btn"
        @click="openRequestForm(product)"
      >
        {{ product }}
      </v-btn>
    </div>

    <!-- Модальное окно с формой заявки -->
    <v-dialog
  v-model="dialog"
  max-width="600"
  transition="scale-transition"
>
  <v-card class="rounded-xl" elevation="8">
    <!-- Заголовок с иконкой -->
    <v-card-title class="text-h4 font-weight-bold pt-6 pb-2 d-flex align-center">
      <v-icon icon="mdi-file-document-outline" size="36" color="primary" class="mr-3"></v-icon>
      Форма заявки
    </v-card-title>

    <!-- Подзаголовок -->
    <v-card-subtitle class="text-body-1 text-medium-emphasis pb-4 px-6">
      Оставьте свои контакты и опишите потребности – мы подберём оптимальное решение.
    </v-card-subtitle>

    <v-card-text class="pt-0">
      <v-form ref="form" v-model="valid">
        <v-row>
          <v-col cols="12">
            <v-text-field
              v-model="formData.description"
              label="Опишите то, что Вам необходимо"
              required
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.fullName"
              label="ФИО"
              required
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.email"
              label="Ваш Email"
              type="email"
              required
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.phone"
              label="Телефон"
              type="tel"
              required
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.institution"
              label="Наименование учреждения"
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-text-field
              v-model="formData.requiredPosition"
              label="Необходимая позиция/товар/оборудование"
              required
              variant="outlined"
              rounded="lg"
              density="comfortable"
              :readonly="!!selectedProduct"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.size"
              label="Типоразмеры"
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.configuration"
              label="Конфигурация либо другие особенности"
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.quantity"
              label="Кол-во"
              type="number"
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="formData.preferredManufacturer"
              label="Предпочтительный производитель / ссылка"
              variant="outlined"
              rounded="lg"
              density="comfortable"
            ></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model="formData.comment"
              label="Комментарий"
              variant="outlined"
              rounded="lg"
              density="comfortable"
              rows="3"
            ></v-textarea>
          </v-col>

          <v-col cols="12">
            <v-checkbox
              v-model="formData.consent"
              label="Нажимая на кнопку, вы даете согласие на обработку персональных данных и соглашаетесь c политикой конфиденциальности"
              required
              color="primary"
            ></v-checkbox>
          </v-col>
        </v-row>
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
  </div>
</template>

<script setup>
import { ref } from 'vue'

const products = [
  'Наркозно-дыхательные аппараты',
  'Аппараты ИВЛ',
  'Мониторы пациента',
  'Инфузионные насосы',
  'Неинвазивная вентиляция',
  'Увлажнители дых.смеси',
  'Перкуссионатор',
  'Аппарат для СЛР',
  'Тромбоэластограф',
  'Многофункциональная мебель',
  'Расходные материалы отделения ОАР',
  'Имплантируемые порт-системы'
]

const dialog = ref(false)
const valid = ref(false)
const selectedProduct = ref('')

const formData = ref({
  description: '',
  fullName: '',
  email: '',
  phone: '',
  institution: '',
  requiredPosition: '',
  size: '',
  configuration: '',
  quantity: null,
  preferredManufacturer: '',
  comment: '',
  consent: false
})

const openRequestForm = (product) => {
  selectedProduct.value = product
  formData.value.requiredPosition = product
  dialog.value = true
}

const submitRequest = () => {
  if (!valid.value) return
  console.log('Заявка с оборудования:', formData.value)
  // Сброс формы
  formData.value = {
    description: '',
    fullName: '',
    email: '',
    phone: '',
    institution: '',
    requiredPosition: '',
    size: '',
    configuration: '',
    quantity: null,
    preferredManufacturer: '',
    comment: '',
    consent: false
  }
  dialog.value = false
}
</script>

<style scoped>
.anesthesiology-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
}
.page-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 32px;
  font-weight: 500;
  text-align: center;
}
.products-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
}
.product-btn {
  min-width: 240px;
  font-size: 1rem;
  text-transform: none;
  padding: 10px 16px;
}
@media (max-width: 600px) {
  .product-btn {
    min-width: 100%;
  }
}
</style>