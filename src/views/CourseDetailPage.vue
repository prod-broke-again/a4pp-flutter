<template>
  <ion-page>
    <app-header 
      :title="course?.title || 'Курс'"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
      <div v-if="isLoading" class="ion-padding">
        <ion-skeleton-text animated style="height: 200px; border-radius: 16px; margin-bottom: 16px;"></ion-skeleton-text>
        <h1><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h1>
        <p><ion-skeleton-text animated></ion-skeleton-text></p>
        <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
      </div>

      <div v-else-if="course">
        <div class="course-image-container">
          <img v-if="course.image" :src="course.image_url" :alt="course.title" class="course-image" />
          <div v-else class="image-placeholder">
            <ion-icon :icon="libraryOutline" class="placeholder-icon"></ion-icon>
          </div>
          <div class="image-overlay"></div>
        </div>

        <div class="ion-padding course-content">
          <ion-badge color="primary">{{ course.category?.name || 'Без категории' }}</ion-badge>
          <h1 class="course-title">{{ course.title }}</h1>
          
          <div class="course-description" v-html="course.description"></div>

          <ion-button expand="block" class="action-button" @click="toggleFavorite">
            <ion-icon slot="start" :icon="isFavorited ? heart : heartOutline"></ion-icon>
            {{ isFavorited ? 'В избранном' : 'Добавить в избранное' }}
          </ion-button>
          
          <div class="section-header">
            <h2 class="section-title">Материалы курса</h2>
          </div>
          <ion-list :inset="true" v-if="course.contents && course.contents.length">
            <ion-item v-for="item in course.contents" :key="item.id" button :detail="true">
              <ion-icon slot="start" :icon="playCircleOutline" color="primary"></ion-icon>
              <ion-label>
                <h3>{{ item.title }}</h3>
                <p>{{ item.section }}</p>
              </ion-label>
            </ion-item>
          </ion-list>
          <div v-else class="empty-state-local">
            <p>Материалы курса скоро появятся.</p>
          </div>
        </div>
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="libraryOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Курс не найден</h3>
        <p class="empty-subtitle">Не удалось загрузить информацию о курсе.</p>
        <ion-button fill="outline" @click="router.back()">Назад</ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonIcon, IonBadge, IonButton, IonList, IonItem, IonLabel } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue'
import { useContentStore } from '@/stores/content.store';
import { libraryOutline, playCircleOutline, heart, heartOutline } from 'ionicons/icons';
import { contentService } from '@/services/content.service';

const route = useRoute();
const router = useRouter();
const contentStore = useContentStore();

const isLoading = ref(true);
const isFavorited = ref(false);

const course = computed(() => contentStore.selectedCourse);

const toggleFavorite = async () => {
  if (!course.value) return;
  try {
    const response = await contentService.toggleFavorite(course.value.id, 'App\\Models\\Course');
    isFavorited.value = response.is_favorited;
  } catch (error) {
    console.error('Ошибка при добавлении в избранное:', error);
  }
};

onMounted(async () => {
  const slug = route.params.id as string;
  try {
    isLoading.value = true;
    const loadedCourse = await contentStore.loadCourse(slug);
    if (loadedCourse) {
      isFavorited.value = loadedCourse.is_favorited;
    }
  } catch (error) {
    console.error('Ошибка загрузки курса:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
/* Стили остаются похожими, но удаляем author-info и добавляем новые при необходимости */
.course-image-container {
  position: relative;
  height: 250px;
}
.course-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100px;
  background: linear-gradient(to top, var(--ion-background-color, #fff), transparent);
}
.course-content {
  margin-top: -50px;
  position: relative;
  z-index: 1;
}
.course-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 16px;
}
.course-description {
  margin-bottom: 24px;
}
.action-button {
  margin-bottom: 24px;
}
.section-title {
  font-size: 1.2rem;
  font-weight: 600;
}
.empty-state, .empty-state-local {
  text-align: center;
  padding: 16px;
  color: var(--ion-color-medium);
}
</style>
