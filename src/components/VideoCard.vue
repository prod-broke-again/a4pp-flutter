<template>
  <div class="video-card" @click="$emit('click')">
    <!-- Обложка видео -->
    <div class="video-thumbnail">
      <img 
        :src="video.thumbnail || '/logo.png'" 
        :alt="video.title"
        @error="handleImageError"
      />
      
      <!-- Длительность видео -->
      <div v-if="video.duration" class="duration-badge">
        {{ formatDuration(video.duration) }}
      </div>
      
      <!-- Overlay при наведении -->
      <div class="play-overlay">
        <ion-icon :icon="playCircleOutline" class="play-icon"></ion-icon>
      </div>
    </div>

    <!-- Информация о видео -->
    <div class="video-info">
      <!-- Заголовок -->
      <h3 class="video-title">{{ video.title }}</h3>
      
      <!-- Автор -->
      <div class="video-author">
        <ion-avatar class="author-avatar">
          <img :src="video.author.avatar || '/logo.png'" :alt="video.author.firstname" />
        </ion-avatar>
        <span class="author-name">{{ video.author.firstname }} {{ video.author.lastname }}</span>
      </div>
      
      <!-- Статистика -->
      <div class="video-stats">
        <span class="views-count">{{ formatViews(video.views_count) }} просмотров</span>
        <span class="video-date">{{ formatDate(video.created_at) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon, IonAvatar } from '@ionic/vue'
import { playCircleOutline } from 'ionicons/icons'
import type { Video } from '@/services/content.service'

interface Props {
  video: Video
}

const props = defineProps<Props>()

defineEmits<{
  click: []
}>()

const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

const formatViews = (views: number): string => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`
  }
  return views.toString()
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 1) return 'Вчера'
  if (diffDays < 7) return `${diffDays} дней назад`
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} недель назад`
  if (diffDays < 365) return `${Math.ceil(diffDays / 30)} месяцев назад`
  return `${Math.ceil(diffDays / 365)} лет назад`
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/logo.png'
}
</script>

<style scoped>
.video-card {
  background: var(--ion-color-light);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.video-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.video-thumbnail {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--ion-color-primary);
}

.video-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.video-card:hover .video-thumbnail img {
  transform: scale(1.05);
}

.duration-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
}

.play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.3s ease;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  padding: 16px;
}

.video-card:hover .play-overlay {
  opacity: 1;
}

.play-icon {
  font-size: 2rem;
  color: white;
}

.video-info {
  padding: 16px;
}

.video-title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: var(--ion-text-color);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-author {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.author-avatar {
  width: 24px;
  height: 24px;
}

.author-name {
  font-size: 0.9rem;
  color: var(--ion-color-medium);
  font-weight: 500;
}

.video-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--ion-color-medium);
}

.views-count {
  font-weight: 500;
}

.video-date {
  opacity: 0.8;
}

@media (prefers-color-scheme: dark) {
  .video-card {
    background: var(--ion-color-dark-shade);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  
  .video-card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  }
  
  .video-thumbnail {
    background: var(--ion-color-primary-shade);
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .video-thumbnail {
    height: 160px;
  }
  
  .video-info {
    padding: 12px;
  }
  
  .video-title {
    font-size: 0.9rem;
  }
  
  .video-stats {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>
