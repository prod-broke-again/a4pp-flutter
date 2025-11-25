<template>
  <div class="category-card" @click="$emit('click')">
    <!-- Обложка категории -->
    <div class="category-thumbnail">
      <img 
        :src="category.thumbnail || '/logo.png'" 
        :alt="category.name"
        @error="handleImageError"
      />
      
      <!-- Overlay с информацией -->
      <div class="category-overlay">
        <div class="category-info">
          <h3 class="category-name">{{ category.name }}</h3>
          <div class="category-stats">
            <span v-if="category.videos_count > 0" class="videos-count">
              {{ category.videos_count }} видео
            </span>
            <span v-if="category.subcategories_count > 0" class="subcategories-count">
              {{ category.subcategories_count }} подкатегорий
            </span>
          </div>
        </div>
        
        <!-- Иконка стрелки -->
        <ion-icon :icon="chevronForwardOutline" class="arrow-icon"></ion-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { IonIcon } from '@ionic/vue'
import { chevronForwardOutline } from 'ionicons/icons'
import type { VideoCategory } from '@/services/content.service'

interface Props {
  category: VideoCategory
}

defineProps<Props>()

defineEmits<{
  click: []
}>()

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/logo.png'
}
</script>

<style scoped>
.category-card {
  background: var(--ion-color-light);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
}

.category-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border-color: var(--ion-color-primary);
}

.category-thumbnail {
  position: relative;
  width: 100%;
  height: 120px;
  overflow: hidden;
  background: linear-gradient(135deg, var(--ion-color-primary), var(--ion-color-primary-shade));
}

.category-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.category-card:hover .category-thumbnail img {
  transform: scale(1.05);
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 16px;
}

.category-info {
  flex: 1;
}

.category-name {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: white;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category-stats {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.videos-count,
.subcategories-count {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.arrow-icon {
  font-size: 1.2rem;
  color: white;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.category-card:hover .arrow-icon {
  opacity: 1;
}

@media (prefers-color-scheme: dark) {
  .category-card {
    background: var(--ion-color-dark-shade);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  
  .category-card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  }
  
  .category-thumbnail {
    background: linear-gradient(135deg, var(--ion-color-primary-shade), var(--ion-color-primary-tint));
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .category-thumbnail {
    height: 100px;
  }
  
  .category-overlay {
    padding: 12px;
  }
  
  .category-name {
    font-size: 0.9rem;
  }
  
  .videos-count,
  .subcategories-count {
    font-size: 0.7rem;
  }
}
</style>
