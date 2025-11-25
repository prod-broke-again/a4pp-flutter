<template>
  <ion-card class="course-card" @click="handleClick">
    <div class="card-image-container">
      <img v-if="image" :src="image" :alt="title" class="card-image" />
      <div v-else class="image-placeholder">
        <ion-icon :icon="libraryOutline" class="placeholder-icon"></ion-icon>
      </div>
      <div class="image-overlay">
        <div class="course-badge" v-if="category">
          <span>{{ category }}</span>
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
  libraryOutline,
  heart,
  heartOutline,
} from 'ionicons/icons'
import { computed, ref } from 'vue'

interface Props {
  item: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'click'): void
}>()

const title = computed(() => props.item?.title || '')
const description = computed(() => props.item?.short_description || props.item?.description || '')
const image = computed(() => props.item?.image || '')
const category = computed(() => props.item?.category?.name || null)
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
.course-card {
  margin: 0 0 20px 0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.course-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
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

.course-card:hover .card-image {
  transform: scale(1.05);
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--ion-color-secondary-tint), var(--ion-color-secondary-shade));
}

.placeholder-icon {
  font-size: 3rem;
  color: white;
}

.image-overlay {
  position: absolute;
  top: 12px;
  left: 12px;
}

.course-badge {
  background: rgba(var(--ion-color-primary-rgb), 0.9);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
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
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--ion-color-step-150);
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--ion-color-medium);
}

.meta-item.favorite-icon {
  cursor: pointer;
  color: var(--ion-color-danger);
}

.meta-icon {
  font-size: 1.4rem;
  color: var(--ion-color-secondary);
}

@media (prefers-color-scheme: dark) {
  .course-card {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  .course-card:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  }
  .card-title {
    color: var(--ion-color-light);
  }
  .card-meta {
    border-top-color: var(--ion-color-step-250);
  }
}
</style>
