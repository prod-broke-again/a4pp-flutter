<template>
  <ion-page>
    <app-header 
      :title="meeting?.name || 'Встреча'"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
       <div v-if="isLoading" class="ion-padding">
         <ion-skeleton-text animated style="height: 200px; border-radius: 16px; margin-bottom: 16px;"></ion-skeleton-text>
         <h1><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h1>
         <p><ion-skeleton-text animated></ion-skeleton-text></p>
         <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
      </div>

      <div v-else-if="meeting">
        <div class="meeting-image-container">
          <img v-if="meeting.image" :src="meeting.image" :alt="meeting.name" class="meeting-image" />
           <div v-else class="image-placeholder">
            <ion-icon :icon="calendarOutline" class="placeholder-icon"></ion-icon>
          </div>
          <div class="image-overlay"></div>
        </div>

        <div class="ion-padding meeting-content">
          <ion-badge color="primary">{{ meeting.category?.name || 'Без категории' }}</ion-badge>
          <h1 class="meeting-title">{{ meeting.name }}</h1>

          <div class="organizer-info" v-if="meeting.organizer">
            <ion-avatar>
              <img :src="meeting.organizer.avatar" :alt="meeting.organizer.firstname">
            </ion-avatar>
            <ion-label>
              <h2>{{ meeting.organizer.firstname }} {{ meeting.organizer.lastname }}</h2>
              <p>Организатор</p>
            </ion-label>
          </div>
          
          <p class="meeting-description">{{ meeting.description }}</p>
          
          <ion-list :inset="true">
            <ion-item>
              <ion-icon slot="start" :icon="calendarClearOutline"></ion-icon>
              <ion-label>{{ meeting.formatted_date }}</ion-label>
            </ion-item>
             <ion-item>
              <ion-icon slot="start" :icon="timeOutline"></ion-icon>
              <ion-label>{{ meeting.formatted_start_time }} - {{ meeting.formatted_end_time }}</ion-label>
            </ion-item>
            <ion-item>
              <ion-icon slot="start" :icon="locationOutline"></ion-icon>
              <ion-label>{{ meeting.format_label }}</ion-label>
            </ion-item>
             <ion-item lines="none">
              <ion-icon slot="start" :icon="peopleOutline"></ion-icon>
              <ion-label>{{ meeting.participants_count }} / {{ meeting.max_participants }} участников</ion-label>
            </ion-item>
          </ion-list>
          
          <ion-button expand="block" class="register-button">
            Зарегистрироваться
          </ion-button>
          
        </div>

        <comments-block 
          v-if="meeting"
          entity-type="meeting" 
          :entity-id="meeting.slug"
        />
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="calendarOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Встреча не найдена</h3>
        <p class="empty-subtitle">Не удалось загрузить информацию о встрече.</p>
        <ion-button fill="outline" @click="router.back()">Назад</ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonIcon, IonBadge, IonButton, IonList, IonItem, IonLabel, IonAvatar } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue'
import { useContentStore } from '@/stores/content.store';
import { calendarOutline, calendarClearOutline, timeOutline, locationOutline, peopleOutline } from 'ionicons/icons';
import CommentsBlock from '@/components/CommentsBlock.vue';

const route = useRoute();
const router = useRouter();
const contentStore = useContentStore();

const isLoading = ref(true);

const meeting = computed(() => contentStore.selectedMeeting);

onMounted(async () => {
  const slug = route.params.id as string;
  try {
    isLoading.value = true;
    await contentStore.loadMeeting(slug);
  } catch (error) {
    console.error('Ошибка загрузки встречи:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.meeting-image-container {
  position: relative;
  height: 250px;
  background-color: #f0f0f0;
}
.meeting-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.placeholder-icon {
  font-size: 5rem;
  color: var(--ion-color-medium);
}
.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100px;
  background: linear-gradient(to top, var(--ion-background-color, #fff), transparent);
}

.meeting-content {
  margin-top: -50px;
  position: relative;
  z-index: 1;
}

.meeting-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 16px;
}

.organizer-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.organizer-info ion-avatar {
  width: 48px;
  height: 48px;
}

.organizer-info h2 {
  font-weight: 600;
  margin: 0;
}
.organizer-info p {
  font-size: 0.9rem;
  color: var(--ion-color-medium);
  margin: 0;
}

.meeting-description {
  color: var(--ion-color-medium-shade);
  line-height: 1.6;
  margin-bottom: 24px;
}

.register-button {
  margin-top: 24px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 16px;
}

.empty-icon {
  font-size: 4rem;
  color: var(--ion-color-medium);
  margin-bottom: 16px;
}

.empty-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.empty-subtitle {
  color: var(--ion-color-medium);
  margin-bottom: 16px;
}
</style>
