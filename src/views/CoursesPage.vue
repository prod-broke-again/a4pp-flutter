<template>
  <ion-page>
    <app-header 
      title="Курсы"
      :show-search="true"
      search-placeholder="Поиск курсов..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
    />

    <ion-content :fullscreen="true">
      <!-- Фильтры -->
      <content-filter 
        v-model="selectedCategory" 
        :filters="categoryFilters"
        @update:modelValue="handleFilterChange"
      />

      <!-- Содержимое -->
      <div v-if="isLoading" class="ion-padding">
        <ion-list>
          <ion-item v-for="n in 5" :key="n" lines="none">
            <ion-thumbnail slot="start">
              <ion-skeleton-text animated></ion-skeleton-text>
            </ion-thumbnail>
            <ion-label>
              <h3><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h3>
              <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
              <p><ion-skeleton-text animated style="width: 30%;"></ion-skeleton-text></p>
            </ion-label>
          </ion-item>
        </ion-list>
      </div>

      <div v-else-if="courses.length > 0" class="courses-container">
        <course-card
          v-for="course in courses"
          :key="course.id"
          :item="course"
          @click="goToCourse(course.slug)"
        />
      </div>

      <div v-else class="empty-state">
        <ion-icon :icon="libraryOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Курсы не найдены</h3>
        <p class="empty-subtitle">Попробуйте изменить фильтры или поисковый запрос.</p>
        <ion-button fill="outline" @click="resetFilters">Сбросить фильтры</ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonContent, 
  IonSegment, 
  IonSegmentButton, 
  IonLabel,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonThumbnail,
  IonSkeletonText,
  IonToolbar
} from '@ionic/vue'
import { libraryOutline } from 'ionicons/icons'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content.store'
import AppHeader from '@/components/AppHeader.vue'
import CourseCard from '@/components/CourseCard.vue'
import ContentFilter from '@/components/ContentFilter.vue'
import { contentService } from '@/services/content.service'

const router = useRouter()
const contentStore = useContentStore()

// Состояние
const selectedFilter = ref('all') // Оставляем для совместимости, но теперь это ID категории
const searchQuery = ref('')
const categories = ref<{ id: number; name: string; slug: string; courses_count: number }[]>([])
const selectedCategory = ref<string | number>('all')

// Геттеры
const courses = computed(() => contentStore.courses || [])
const isLoading = computed(() => contentStore.isLoading)
const categoryFilters = computed(() => {
  const filters = categories.value.map(cat => ({ value: cat.id, label: cat.name }))
  return [{ value: 'all', label: 'Все' }, ...filters]
})

// Методы
const loadCourses = async () => {
  try {
    const params: any = {
      search: searchQuery.value || undefined,
      page: 1,
      per_page: 20,
      category_id: selectedCategory.value !== 'all' ? selectedCategory.value : undefined
    };
    // TODO: Добавить фильтрацию по `enrolled` и `free`, когда API будет это поддерживать
    await contentStore.loadCourses(params)
  } catch (err) {
    console.error('Ошибка загрузки курсов:', err)
  }
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  loadCourses()
}

const handleSearchClear = () => {
  searchQuery.value = ''
  loadCourses()
}

const handleFilterChange = () => {
  loadCourses()
}

const resetFilters = () => {
  selectedCategory.value = 'all'
  searchQuery.value = ''
  loadCourses()
}

const goToCourse = (slug: string) => {
  router.push(`/app/course/${slug}`)
}

const loadCategories = async () => {
  try {
    categories.value = await contentService.getCourseCategories()
  } catch (error) {
    console.error('Ошибка загрузки категорий курсов:', error)
  }
}

// Жизненный цикл
onMounted(() => {
  if (contentStore.courses.length === 0) {
    loadCourses()
  }
  loadCategories()
})
</script>

<style scoped>
.courses-container {
  padding: 16px;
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
</style>
