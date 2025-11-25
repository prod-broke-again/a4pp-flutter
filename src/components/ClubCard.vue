<template>
  <ion-card class="club-card" @click="handleClick">
    <div class="card-image-container">
      <img v-if="image" :src="image" :alt="title" class="card-image" />
      <div v-else class="image-placeholder">
        <ion-icon :icon="peopleOutline" class="placeholder-icon"></ion-icon>
      </div>
      <div class="image-overlay">
        <div class="club-badge" v-if="isJoined">
          <ion-icon :icon="checkmarkCircle" class="badge-icon"></ion-icon>
          <span>Участник</span>
        </div>
      </div>
    </div>
    
    <ion-card-content class="card-content">
      <h2 class="card-title">{{ title }}</h2>
      
      <div class="card-description" v-html="description"></div>
      
      <div class="card-meta">
        <div class="meta-item favorite-icon" @click.stop="toggleFavorite">
          <ion-icon :icon="isFavorited ? heart : heartOutline"></ion-icon>
        </div>
      </div>
      
      <div class="card-stats">
        <div class="stat-item">
          <ion-icon :icon="calendarOutline" class="stat-icon"></ion-icon>
          <span>{{ nextMeeting || 'Скоро' }}</span>
        </div>
      </div>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { 
  IonCard, 
  IonCardContent, 
  IonIcon 
} from '@ionic/vue'
import { 
  peopleOutline,
  calendarOutline,
  checkmarkCircle,
  heart,
  heartOutline
} from 'ionicons/icons'
import { computed, ref } from 'vue'

interface Props {
  item: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'click'): void
}>()

const title = computed(() => {
  return props.item?.title || props.item?.name || ''
})

const description = computed(() => {
  return props.item?.short_description || props.item?.excerpt || props.item?.description || ''
})

const image = computed(() => {
  return props.item?.image || props.item?.thumbnail || props.item?.image_url || ''
})

const participantsCount = computed(() => {
  return props.item?.participants_count || props.item?.members_count || 0
})

const nextMeeting = computed(() => {
  return props.item?.next_meeting_date || props.item?.next_event
})

const isJoined = computed(() => {
  return props.item?.is_joined || props.item?.is_member || false
})

const isFavorited = ref(props.item?.is_favorited_by_user || false)

const handleClick = () => {
  emit('click')
}

const toggleFavorite = () => {
  isFavorited.value = !isFavorited.value
  // TODO: Вызвать API для обновления статуса
}
</script>

<style scoped>
.club-card {
  margin: 0 0 20px 0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.club-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

@media (prefers-color-scheme: dark) {
  .club-card {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  
  .club-card:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  }
}

.card-image-container {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.club-card:hover .card-image {
  transform: scale(1.05);
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--ion-color-primary-tint), var(--ion-color-primary-shade));
}

.placeholder-icon {
  font-size: 3rem;
  color: white;
}

.image-overlay {
  position: absolute;
  top: 12px;
  right: 12px;
}

.club-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(76, 175, 80, 0.9);
  color: white;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
}

.badge-icon {
  font-size: 1.2rem;
}

.card-content {
  padding: 16px;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: var(--ion-color-dark);
  line-height: 1.3;
}

.card-description {
  font-size: 0.9rem;
  color: var(--ion-color-medium-shade);
  line-height: 1.5;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-description :deep(p) {
  margin: 0 0 8px 0;
}

.card-description :deep(p:last-child) {
  margin-bottom: 0;
}

.card-description :deep(strong) {
  font-weight: 600;
  color: var(--ion-color-dark);
}

.card-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
  align-items: flex-end;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--ion-color-medium);
}

.meta-item.favorite-icon {
  cursor: pointer;
  color: var(--ion-color-danger);
  font-size: 1.4rem;
}

.meta-icon {
  font-size: 1.2rem;
  color: var(--ion-color-primary);
}

.card-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--ion-color-step-150);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: var(--ion-color-medium-shade);
}

.stat-icon {
  font-size: 1.2rem;
  color: var(--ion-color-primary);
}

@media (prefers-color-scheme: dark) {
  .card-title {
    color: var(--ion-color-light);
  }
  
  .card-description :deep(strong) {
    color: var(--ion-color-light);
  }
  
  .card-stats {
    border-top-color: var(--ion-color-step-250);
  }
}
</style>
