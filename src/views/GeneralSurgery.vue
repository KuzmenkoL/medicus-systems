<template>
  <div class="general-surgery-container">
    <h1 class="page-title">Общая хирургия</h1>

    <!-- Сетка кнопок товаров -->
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

    <!-- Дополнительный текст -->
    <div class="info-text">
      <p>
        Наша компания сотрудничает с большим количеством отечественных и импортных производителей, имеет собственные разработки. Отправьте заявку в форме обратной связи и мы подберем необходимые расходники или оборудование.
      </p>
      <p>
        С вами свяжется региональный менеджер по направлению "хирургия" Георгий Игоревич<br>
        e-mail: olimp-nsk@bk.ru , тел.: +7 (981) 936 09 56
      </p>
    </div>

    <!-- Модальное окно с улучшенной формой заявки -->
    <v-dialog
      v-model="dialog"
      max-width="600"
      transition="scale-transition"
    >
      <v-card class="rounded-xl" elevation="8">
        <v-card-title class="text-h4 font-weight-bold pt-6 pb-2 d-flex align-center">
          <v-icon icon="mdi-file-document-outline" size="36" color="primary" class="mr-3"></v-icon>
          Форма заявки
        </v-card-title>

        <v-card-subtitle class="text-body-1 text-medium-emphasis pb-4 px-6">
          Оставьте свои контакты и опишите потребности – мы подберём необходимое оборудование.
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
  'Аппараты для вакуум-инстилляционной терапии',
  'Системы освещения',
  'Консоли',
  'Эндовидеохирургические комплексы',
  'Ретракторные системы',
  'Инструменты электролигирующие',
  'Инструменты для малоинвазивной хирургии',
  'Инструменты для открытой хирургии',
  'Создать заказ на подборку инструментария'
]

const dialog = ref(false)
const valid = ref(false)
const selectedProduct = ref('')
const form = ref(null)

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

const submitRequest = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  console.log('Заявка с хирургии:', formData.value)
  // Здесь можно отправить данные на сервер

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
  form.value.resetValidation()
  dialog.value = false
}
</script>

<style scoped>
.general-surgery-container {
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
  margin-bottom: 40px;
}
.product-btn {
  min-width: 280px;
  font-size: 1rem;
  text-transform: none;
  padding: 10px 16px;
}
.info-text {
  background-color: #f5f5f5;
  border-left: 4px solid #4a90e2;
  padding: 20px 24px;
  border-radius: 4px;
  font-size: 1rem;
  line-height: 1.6;
  color: #444;
  margin-bottom: 40px;
}
.info-text p {
  margin-bottom: 12px;
}
.info-text p:last-child {
  margin-bottom: 0;
}
@media (max-width: 600px) {
  .general-surgery-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .product-btn {
    min-width: 100%;
  }
}
</style>