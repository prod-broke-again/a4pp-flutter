<template>
  <ion-page>
    <app-header 
      :title="video?.title || 'Видео'"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
       <div v-if="isLoading" class="ion-padding">
         <ion-skeleton-text animated style="height: 200px; border-radius: 16px; margin-bottom: 16px;"></ion-skeleton-text>
         <h1><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h1>
         <p><ion-skeleton-text animated></ion-skeleton-text></p>
         <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
      </div>

      <div v-else-if="video">
        <div v-if="video.video_url" class="video-player-container">
           <iframe :src="video.video_url" frameborder="0" allowfullscreen></iframe>
        </div>
         <div v-else class="image-placeholder">
            <ion-icon :icon="videocamOffOutline" class="placeholder-icon"></ion-icon>
            <p>Видео недоступно</p>
          </div>

        <div class="ion-padding video-content">
          <ion-badge color="primary">{{ video.video_folder.name }}</ion-badge>
          <h1 class="video-title">{{ video.title }}</h1>
          
          <p class="video-description">{{ video.description }}</p>
          
           <div class="stats-grid">
            <div class="stat-item">
              <ion-icon :icon="eyeOutline"></ion-icon>
              <span>{{ video.view_count }} просмотров</span>
            </div>
            <div class="stat-item">
              <ion-icon :icon="timeOutline"></ion-icon>
              <span>{{ video.duration_minutes }} мин</span>
            </div>
             <div class="stat-item">
                <ion-button fill="clear" size="small">
                    <ion-icon slot="icon-only" :icon="heartOutline"></ion-icon>
                </ion-button>
                <ion-button fill="clear" size="small">
                    <ion-icon slot="icon-only" :icon="bookmarkOutline"></ion-icon>
                </ion-button>
             </div>
          </div>
          
           <div class="section-header">
            <h2 class="section-title">В этой же папке</h2>
          </div>
           <ion-list v-if="relatedVideos.length > 0">
             <ion-item v-for="related in relatedVideos" :key="related.id" button @click="goToVideo(related.slug)">
                <ion-thumbnail slot="start">
                    <img :src="related.thumbnail_url" :alt="related.title">
                </ion-thumbnail>
                <ion-label>
                    <h2>{{ related.title }}</h2>
                    <p>{{ related.duration_minutes }} мин</p>
                </ion-label>
             </ion-item>
           </ion-list>
           <div v-else>
             <p>Других видео в этой папке нет.</p>
           </div>
        </div>
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="videocamOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Видео не найдено</h3>
        <p class="empty-subtitle">Не удалось загрузить информацию о видео.</p>
        <ion-button fill="outline" @click="router.back()">Назад</ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonIcon, IonBadge, IonButton, IonList, IonItem, IonLabel, IonThumbnail } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue'
import { useContentStore } from '@/stores/content.store';
import { videocamOutline, videocamOffOutline, eyeOutline, timeOutline, heartOutline, bookmarkOutline } from 'ionicons/icons';

const route = useRoute();
const router = useRouter();
const contentStore = useContentStore();

const isLoading = ref(true);

const video = computed(() => contentStore.selectedVideo);
const relatedVideos = computed(() => contentStore.relatedVideos || []);

const loadData = async (slug: string) => {
   try {
    isLoading.value = true;
    await contentStore.loadVideo(slug);
    if(video.value?.id) {
        await contentStore.loadFolderVideos(video.value.id)
    }
  } catch (error) {
    console.error('Ошибка загрузки видео:', error);
  } finally {
    isLoading.value = false;
  }
}

const goToVideo = (slug: string) => {
    router.push({ name: 'VideoDetail', params: { id: slug } })
    loadData(slug)
}

onMounted(() => {
  const slug = route.params.id as string;
  loadData(slug)
});
</script>

<style scoped>
.video-player-container {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 */
  height: 0;
  overflow: hidden;
  max-width: 100%;
  background: #000;
}

.video-player-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.image-placeholder {
  width: 100%;
  height: 250px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
}
.placeholder-icon {
  font-size: 5rem;
  color: var(--ion-color-medium);
}

.video-content {
  position: relative;
  z-index: 1;
}

.video-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 16px;
}

.video-description {
  color: var(--ion-color-medium-shade);
  line-height: 1.6;
  margin-bottom: 24px;
}

.stats-grid {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(var(--ion-color-primary-rgb), 0.05);
    padding: 8px 16px;
    border-radius: 12px;
    margin-bottom: 24px;
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ion-color-medium-shade);
}

.stat-item ion-icon {
    color: var(--ion-color-primary);
}

.section-header {
  margin-bottom: 16px;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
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
