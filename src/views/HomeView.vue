<template>
  <div class="home-container">
    <!-- Верхний баннер (без изменений) -->
    <div class="image-wrapper">
      <v-img
        :src="postImage"
        alt="Медицинское оборудование"
        class="home-image"
        cover
      />
      <div class="overlay">
        <p class="overlay-title">Поставка медицинского оборудования</p>
        <p class="overlay-subtitle">в государственные и частные медучреждения</p>
        <div class="overlay-features">
          <span>— гибкие условия оплаты</span>
          <span>— поставка в срок</span>
          <span>— сервисное обслуживание</span>
        </div>
      </div>
    </div>

    <!-- Секция каталога (карточки категорий 2×2) -->
    <div class="catalog-section">
      <h2 class="catalog-title">Каталог медицинского оборудования</h2>
      <div class="category-grid">
        <!-- Карточка 1 -->
        <v-card class="category-card" @click="$router.push('/anesthesiology')">
          <v-img :src="anestImage" cover class="card-image">
            <div class="card-overlay">
              <span class="card-title">Анестезиология и реанимация</span>
            </div>
          </v-img>
        </v-card>

        <!-- Карточка 2 -->
        <v-card class="category-card" @click="$router.push('/ultrasonic')">
          <v-img :src="ultraImage" cover class="card-image">
            <div class="card-overlay">
              <span class="card-title">Ультразвуковая диагностика</span>
            </div>
          </v-img>
        </v-card>

        <!-- Карточка 3 -->
        <v-card class="category-card" @click="$router.push('/general-surgery')">
          <v-img :src="xirurgImage" cover class="card-image">
            <div class="card-overlay">
              <span class="card-title">Общая хирургия</span>
            </div>
          </v-img>
        </v-card>

        <!-- Карточка 4 -->
        <v-card class="category-card" @click="$router.push('/radial-diagnostics')">
          <v-img :src="luchImage" cover class="card-image">
            <div class="card-overlay">
              <span class="card-title">Лучевая диагностика</span>
            </div>
          </v-img>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import postImage from '@/assets/post.jpg'
import anestImage from '@/assets/anest.jpg'
import ultraImage from '@/assets/ultra.jpg'
import xirurgImage from '@/assets/xirurg.jpg'
import luchImage from '@/assets/luch.jpg'
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 0;
}

/* === Верхний баннер === */
.image-wrapper {
  position: relative;
  margin: 0 auto 40px auto;
  border-radius: 8px;
  overflow: hidden;
  height: 400px;
}

.home-image {
  width: 100%;
  height: auto;
  display: block;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  text-align: center;
  padding: 20px;
  box-sizing: border-box;
}

.overlay-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.overlay-subtitle {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 24px;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
}

.overlay-features {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  font-size: 1rem;
  font-weight: 400;
}

.overlay-features span {
  background: rgba(255,255,255,0.2);
  padding: 6px 16px;
  border-radius: 40px;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,0.3);
}

/* === Каталог === */
.catalog-section {
  text-align: center;
}

.catalog-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 32px;
  font-weight: 500;
}

/* Сетка 2×2 на всю ширину */
.category-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  width: 100%;
}

.category-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border-radius: 8px;
  overflow: hidden;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15) !important;
}

.card-image {
  height: 250px;  /* можно увеличить для лучшей пропорции */
  position: relative;
}

/* Затемнение и текст поверх изображения */
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.6rem;
  font-weight: 600;
  text-align: center;
  padding: 12px;
  box-sizing: border-box;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
  transition: background 0.2s;
}

.category-card:hover .card-overlay {
  background: rgba(0, 0, 0, 0.5);
}

.card-title {
  max-width: 90%;
  line-height: 1.3;
}

/* Адаптивность для мобильных */
@media (max-width: 600px) {
  .image-wrapper {
    height: 300px;          /* уменьшаем высоту баннера на мобильных */
  }

  .overlay-title {
    font-size: 1.3rem;
  }

  .overlay-subtitle {
    font-size: 1rem;
    margin-bottom: 16px;
  }

  .overlay-features {
    gap: 12px;
    font-size: 0.9rem;
  }

  .catalog-title {
    font-size: 1.5rem;
  }

  .category-grid {
    grid-template-columns: 1fr; /* на мобильных карточки в один столбец */
    gap: 16px;
    max-width: 100%;
  }

  .card-image {
    height: 180px;
  }
}
</style>