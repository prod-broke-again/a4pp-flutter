<template>
  <ion-page>
    <app-header 
      :title="currentTitle"
      :show-back="breadcrumbs.length > 0"
      :show-search="currentLevel === 'videos'"
      search-placeholder="Поиск видео..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
      @back="goBack"
    />

    <ion-content :fullscreen="true">
      <!-- Хлебные крошки -->
      <div v-if="breadcrumbs.length > 0" class="breadcrumbs">
        <ion-chip 
          v-for="(crumb, index) in breadcrumbs" 
          :key="index"
          :color="index === breadcrumbs.length - 1 ? 'primary' : 'medium'"
          @click="navigateToBreadcrumb(index)"
        >
          <ion-icon :icon="index === 0 ? homeOutline : folderOutline"></ion-icon>
          <ion-label>{{ crumb.name }}</ion-label>
        </ion-chip>
      </div>

      <!-- Загрузка -->
      <div v-if="isLoading" class="ion-padding">
        <ion-grid>
          <ion-row>
            <ion-col 
              size="6" 
              size-md="4" 
              size-lg="3" 
              v-for="n in (currentLevel === 'categories' ? 8 : 12)" 
              :key="n"
            >
              <ion-skeleton-text animated style="width: 100%; height: 200px; border-radius: 12px;"></ion-skeleton-text>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>

      <!-- Категории -->
      <div v-else-if="currentLevel === 'categories' && categories.length > 0" class="ion-padding">
        <div class="section-header">
          <h2 class="section-title">Категории видео</h2>
          <p class="section-subtitle">Выберите категорию для просмотра видео</p>
        </div>
        
        <ion-grid>
          <ion-row>
            <ion-col size="6" size-md="4" size-lg="3" v-for="category in categories" :key="category.id">
              <category-card
                :category="category"
                @click="openCategory(category)"
              />
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>

      <!-- Подкатегории -->
      <div v-else-if="currentLevel === 'subcategories' && subcategories.length > 0" class="ion-padding">
        <div class="section-header">
          <h2 class="section-title">{{ currentCategory?.name }}</h2>
          <p class="section-subtitle">Выберите подкатегорию</p>
        </div>
        
        <ion-grid>
          <ion-row>
            <ion-col size="6" size-md="4" size-lg="3" v-for="subcategory in subcategories" :key="subcategory.id">
              <category-card
                :category="subcategory"
                @click="openSubcategory(subcategory)"
              />
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>

      <!-- Видео -->
      <div v-else-if="currentLevel === 'videos' && videos.length > 0" class="ion-padding">
        <div class="section-header">
          <h2 class="section-title">{{ currentCategory?.name }}</h2>
          <p class="section-subtitle">{{ videos.length }} видео</p>
        </div>
        
        <ion-grid>
          <ion-row>
            <ion-col size="6" size-md="4" size-lg="3" v-for="video in videos" :key="video.id">
              <video-card
                :video="video"
                @click="goToVideo(video.slug)"
              />
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Бесконечная прокрутка -->
        <ion-infinite-scroll 
          @ionInfinite="loadMoreVideos" 
          :disabled="!hasMorePages"
          threshold="100px"
        >
          <ion-infinite-scroll-content
            loading-spinner="bubbles"
            loading-text="Загружаем еще видео..."
          />
        </ion-infinite-scroll>
      </div>
      
      <!-- Пустое состояние -->
      <div v-else class="empty-state">
        <ion-icon :icon="currentLevel === 'categories' ? folderOutline : videocamOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">
          {{ currentLevel === 'categories' ? 'Категории не найдены' : 'Видео не найдены' }}
        </h3>
        <p class="empty-subtitle">
          {{ currentLevel === 'categories' ? 'Попробуйте обновить страницу.' : 'Попробуйте выбрать другую категорию.' }}
        </p>
        <ion-button fill="outline" @click="resetToRoot">Вернуться к категориям</ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonContent, 
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonSkeletonText,
  IonChip,
  IonLabel,
  IonInfiniteScroll,
  IonInfiniteScrollContent
} from '@ionic/vue'
import { videocamOutline, folderOutline, homeOutline } from 'ionicons/icons'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content.store'
import { contentService } from '@/services/content.service'
import AppHeader from '@/components/AppHeader.vue'
import VideoCard from '@/components/VideoCard.vue'
import CategoryCard from '@/components/CategoryCard.vue'
import type { VideoCategory } from '@/services/content.service'

const router = useRouter()
const contentStore = useContentStore()

// Состояние
const currentLevel = ref<'categories' | 'subcategories' | 'videos'>('categories')
const currentCategory = ref<VideoCategory | null>(null)
const breadcrumbs = ref<Array<{id: number, name: string, level: string}>>([])
const searchQuery = ref('')
const currentPage = ref(1)
const hasMorePages = ref(true)

// Геттеры
const categories = computed(() => contentStore.videoCategories || [])
const subcategories = computed(() => contentStore.videoCategories || [])
const videos = computed(() => contentStore.videos || [])
const isLoading = computed(() => contentStore.isLoading)

// Вычисляемые свойства
const currentTitle = computed(() => {
  if (breadcrumbs.value.length > 0) {
    return breadcrumbs.value[breadcrumbs.value.length - 1].name
  }
  return 'Видеотека'
})

// Методы
const loadCategories = async () => {
  try {
    await contentStore.loadVideoCategories()
  } catch (err) {
    console.error('Ошибка загрузки категорий:', err)
  }
}

const loadSubcategories = async (categorySlug: string) => {
  try {
    // Для подкатегорий используем метод из content store
    return await contentStore.loadVideoSubcategories(categorySlug)
  } catch (err) {
    console.error('Ошибка загрузки подкатегорий:', err)
    return []
  }
}

const loadVideos = async (categorySlug: string, page = 1, reset = false) => {
  if (reset) {
    currentPage.value = 1
    hasMorePages.value = true
    contentStore.videos = []
  }

  try {
    const params: any = {
      page,
      per_page: 12,
      video_folder_id: categorySlug
    }

    if (searchQuery.value) {
      params.search = searchQuery.value
    }

    const result = await contentStore.loadVideos(params)
    
    if (reset) {
      contentStore.videos = result.data
    } else {
      contentStore.videos.push(...result.data)
    }

    hasMorePages.value = result.pagination.current_page < result.pagination.last_page
  } catch (err) {
    console.error('Ошибка загрузки видео:', err)
  }
}

const loadMoreVideos = async (event: CustomEvent) => {
  if (!hasMorePages.value || !currentCategory.value) {
    (event.target as any).complete()
    return
  }

  currentPage.value++
  await loadVideos(currentCategory.value.slug, currentPage.value, false)
  ;(event.target as any).complete()
}

const openCategory = async (category: VideoCategory) => {
  currentCategory.value = category
  breadcrumbs.value.push({
    id: category.id,
    name: category.name,
    level: 'category'
  })

  if (category.subcategories_count > 0) {
    // Загружаем подкатегории
    currentLevel.value = 'subcategories'
    const subcategories = await loadSubcategories(category.slug)
    contentStore.videoCategories = subcategories as any
  } else if (category.videos_count > 0) {
    // Загружаем видео напрямую
    currentLevel.value = 'videos'
    await loadVideos(category.slug, 1, true)
  }
}

const openSubcategory = async (subcategory: VideoCategory) => {
  currentCategory.value = subcategory
  breadcrumbs.value.push({
    id: subcategory.id,
    name: subcategory.name,
    level: 'subcategory'
  })

  if (subcategory.subcategories_count > 0) {
    // Загружаем подкатегории следующего уровня
    currentLevel.value = 'subcategories'
    const subcategories = await loadSubcategories(subcategory.slug)
    contentStore.videoCategories = subcategories as any
  } else if (subcategory.videos_count > 0) {
    // Загружаем видео
    currentLevel.value = 'videos'
    await loadVideos(subcategory.slug, 1, true)
  }
}

const navigateToBreadcrumb = async (index: number) => {
  const targetCrumb = breadcrumbs.value[index]
  breadcrumbs.value = breadcrumbs.value.slice(0, index + 1)
  
  if (targetCrumb.level === 'category') {
    currentLevel.value = 'categories'
    await loadCategories()
  } else {
    // Это подкатегория, нужно загрузить её содержимое
    const subcategories = await loadSubcategories(targetCrumb.name)
    if (subcategories.length > 0) {
      currentLevel.value = 'subcategories'
      contentStore.videoCategories = subcategories as any
    } else {
      currentLevel.value = 'videos'
      await loadVideos(targetCrumb.name, 1, true)
    }
  }
}

const goBack = () => {
  if (breadcrumbs.value.length > 0) {
    navigateToBreadcrumb(breadcrumbs.value.length - 2)
  } else {
    resetToRoot()
  }
}

const resetToRoot = () => {
  currentLevel.value = 'categories'
  currentCategory.value = null
  breadcrumbs.value = []
  searchQuery.value = ''
  loadCategories()
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  if (currentLevel.value === 'videos' && currentCategory.value) {
    loadVideos(currentCategory.value.slug, 1, true)
  }
}

const handleSearchClear = () => {
  searchQuery.value = ''
  if (currentLevel.value === 'videos' && currentCategory.value) {
    loadVideos(currentCategory.value.slug, 1, true)
  }
}

const goToVideo = (slug: string) => {
  router.push(`/app/video/${slug}`)
}

onMounted(async () => {
  await loadCategories()
})
</script>

<style scoped>
.breadcrumbs {
  padding: 16px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--ion-color-step-150);
}

.section-header {
  margin-bottom: 24px;
  text-align: center;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: var(--ion-text-color);
}

.section-subtitle {
  font-size: 1rem;
  color: var(--ion-color-medium);
  margin: 0;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: calc(100% - 120px);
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

ion-chip {
  --background: var(--ion-color-light);
  --color: var(--ion-color-medium);
  cursor: pointer;
  transition: all 0.3s ease;
}

ion-chip:hover {
  --background: var(--ion-color-primary-tint);
  --color: var(--ion-color-primary-contrast);
}

@media (prefers-color-scheme: dark) {
  .breadcrumbs {
    border-bottom-color: var(--ion-color-step-200);
  }
  
  ion-chip {
    --background: var(--ion-color-dark-shade);
  }
  
  ion-chip:hover {
    --background: var(--ion-color-primary-shade);
  }
}
</style>