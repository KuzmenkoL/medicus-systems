<template>
  <div class="ultrasonic-container">
    <!-- Заголовок страницы с иконкой -->
    <div class="header-with-icon">
      <v-icon icon="mdi-ultrasound" size="48" color="primary" class="mr-3"></v-icon>
      <h1 class="page-title">Ультразвуковая диагностика</h1>
    </div>

    <p class="description">
      Заполните форму для получения коммерческого предложения или консультации по оборудованию для ультразвуковой диагностики.
    </p>

    <v-form ref="form" v-model="valid" class="request-form">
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

      <v-btn
        color="primary"
        size="x-large"
        @click="submitRequest"
        :disabled="!valid"
        block
        rounded="pill"
        elevation="2"
        class="mt-4"
      >
        Отправить заявку
      </v-btn>
    </v-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const valid = ref(false)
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

const submitRequest = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  console.log('Заявка с ультразвуковой диагностики:', formData.value)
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
  alert('Заявка отправлена!')
}
</script>

<style scoped>
.ultrasonic-container {
  max-width: 900px;          /* чуть шире для комфорта */
  margin: 0 auto;
  padding: 32px 0;
  color: #555;
  font-family: 'Roboto', sans-serif;
}

.header-with-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.page-title {
  font-size: 2.2rem;
  color: #333;
  font-weight: 500;
  margin: 0;
}

.description {
  text-align: center;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #666;
  margin-bottom: 32px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.request-form {
  background-color: #f9f9f9;
  padding: 32px;
  border-radius: 16px;       /* более скруглённая форма */
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

@media (max-width: 600px) {
  .ultrasonic-container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .page-title {
    font-size: 1.8rem;
  }
  .description {
    font-size: 1rem;
  }
  .request-form {
    padding: 20px;
  }
}
</style>