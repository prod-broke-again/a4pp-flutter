<template>
  <ion-page>
    <app-header 
      :title="club?.name || 'Клуб'"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
       <div v-if="isLoading" class="ion-padding">
         <ion-skeleton-text animated style="height: 200px; border-radius: 16px; margin-bottom: 16px;"></ion-skeleton-text>
         <h1><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h1>
         <p><ion-skeleton-text animated></ion-skeleton-text></p>
      </div>

      <div v-else-if="club">
        <div class="club-image-container">
          <img v-if="club.image" :src="club.image" :alt="club.name" class="club-image" />
          <div v-else class="image-placeholder">
            <ion-icon :icon="peopleOutline" class="placeholder-icon"></ion-icon>
          </div>
           <div class="image-overlay"></div>
        </div>

        <div class="ion-padding club-content">
          <h1 class="club-title">{{ club.name }}</h1>
          
          <div class="club-description" v-html="club.description"></div>

          <ion-button expand="block" class="action-button" @click="toggleFavorite">
             <ion-icon slot="start" :icon="isFavorited ? heart : heartOutline"></ion-icon>
            {{ isFavorited ? 'В избранном' : 'Добавить в избранное' }}
          </ion-button>
          
          <div class="section-header">
            <h2 class="section-title">Ближайшие встречи</h2>
          </div>
          <ion-list :inset="true" v-if="club.upcoming_meetings && club.upcoming_meetings.length">
             <ion-item v-for="meeting in club.upcoming_meetings" :key="meeting.id" button :detail="true">
               <ion-icon slot="start" :icon="calendarOutline" color="primary"></ion-icon>
               <ion-label>
                 <h3>{{ formatDate(meeting.date) }}</h3>
                 <p>{{ meeting.start_time }} - {{ meeting.end_time }}</p>
               </ion-label>
             </ion-item>
           </ion-list>
           <div v-else class="empty-state-local">
            <p>Новых встреч пока не запланировано.</p>
          </div>
        </div>
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="peopleOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Клуб не найден</h3>
        <p class="empty-subtitle">Не удалось загрузить информацию о клубе.</p>
        <ion-button fill="outline" @click="router.back()">Назад</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonIcon, IonButton, IonList, IonItem, IonLabel } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue'
import { useContentStore } from '@/stores/content.store';
import { peopleOutline, heart, heartOutline, calendarOutline } from 'ionicons/icons';
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { contentService } from '@/services/content.service';

const route = useRoute();
const router = useRouter();
const contentStore = useContentStore();

const isLoading = ref(true);
const isFavorited = ref(false);

const club = computed(() => contentStore.selectedClub);

const toggleFavorite = async () => {
  if (!club.value) return;
  try {
    const response = await contentService.toggleFavorite(club.value.id, 'App\\Models\\Club');
    isFavorited.value = response.is_favorited;
  } catch (error) {
    console.error('Ошибка при добавлении в избранное:', error);
  }
};

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  return format(new Date(dateString), 'd MMMM yyyy', { locale: ru })
}

onMounted(async () => {
  const slug = route.params.id as string;
  try {
    isLoading.value = true;
    const loadedClub = await contentStore.loadClub(slug);
    if(loadedClub) {
      isFavorited.value = loadedClub.is_favorited_by_user
    }
  } catch (error) {
    console.error('Ошибка загрузки клуба:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
/* Стили остаются похожими, удаляем owner-info и stats-grid */
.club-image-container {
  position: relative;
  height: 250px;
}
.club-image {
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
.club-content {
  margin-top: -50px;
  position: relative;
  z-index: 1;
}
.club-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 16px;
}
.club-description {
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
