<template>
  <ion-page>
    <app-header 
      title="Блог"
      :show-search="true"
      search-placeholder="Поиск статей..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
    />

    <ion-content :fullscreen="true">
       <ion-toolbar>
        <ion-segment v-model="selectedCategory" @ionChange="handleCategoryChange" scrollable>
          <ion-segment-button value="all">
            <ion-label>Все</ion-label>
          </ion-segment-button>
          <ion-segment-button v-for="category in categories" :key="category.id" :value="category.id">
            <ion-label>{{ category.name }}</ion-label>
          </ion-segment-button>
        </ion-segment>
      </ion-toolbar>
      
      <div v-if="isLoading" class="ion-padding">
        <ion-list>
          <ion-item v-for="n in 5" :key="n" lines="none">
            <ion-thumbnail slot="start">
              <ion-skeleton-text animated></ion-skeleton-text>
            </ion-thumbnail>
            <ion-label>
              <h3><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h3>
              <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
            </ion-label>
          </ion-item>
        </ion-list>
      </div>

      <div v-else-if="blogPosts.length > 0" class="ion-padding">
        <ion-list>
           <content-card
            v-for="post in blogPosts"
            :key="post.id"
            :item="post"
            item-type="blog"
            @click="goToBlog(post.slug)"
          />
        </ion-list>
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="newspaperOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Статьи не найдены</h3>
        <p class="empty-subtitle">Попробуйте изменить фильтры или поисковый запрос.</p>
        <ion-button fill="outline" @click="resetFilters">Сбросить фильтры</ion-button>
      </div>
      
       <ion-infinite-scroll @ionInfinite="loadMore" :disabled="!hasMorePages">
        <ion-infinite-scroll-content></ion-infinite-scroll-content>
      </ion-infinite-scroll>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonContent, 
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonThumbnail,
  IonSkeletonText,
  IonToolbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonInfiniteScroll,
  IonInfiniteScrollContent
} from '@ionic/vue'
import { newspaperOutline } from 'ionicons/icons'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content.store'
import AppHeader from '@/components/AppHeader.vue'
import ContentCard from '@/components/ContentCard.vue'

const router = useRouter()
const contentStore = useContentStore()

// State
const searchQuery = ref('')
const selectedCategory = ref('all')
const currentPage = ref(1)
const hasMorePages = ref(true)

// Getters
const blogPosts = computed(() => contentStore.blogPosts || [])
const categories = computed(() => contentStore.blogCategories || [])
const isLoading = computed(() => contentStore.isLoading && currentPage.value === 1)

// Methods
const loadData = async (page = 1, reset = false) => {
  if (reset) {
    currentPage.value = 1
    hasMorePages.value = true
    contentStore.blogPosts = []
  }
  try {
    const params: any = {
      page,
      per_page: 10,
      search: searchQuery.value || undefined,
      category_id: selectedCategory.value !== 'all' ? Number(selectedCategory.value) : undefined
    }
    const data = await contentStore.loadBlogPosts(params)
    if (data.pagination.last_page <= page) {
      hasMorePages.value = false
    }
  } catch (err) {
    console.error('Ошибка загрузки статей:', err)
    hasMorePages.value = false
  }
}

const loadMore = async (event: CustomEvent) => {
  if (!hasMorePages.value) {
    (event.target as HTMLIonInfiniteScrollElement).complete()
    return
  }
  currentPage.value++
  await loadData(currentPage.value);
  (event.target as HTMLIonInfiniteScrollElement).complete()
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  loadData(1, true)
}

const handleSearchClear = () => {
  searchQuery.value = ''
  loadData(1, true)
}

const handleCategoryChange = () => {
  loadData(1, true)
}

const resetFilters = () => {
  selectedCategory.value = 'all'
  searchQuery.value = ''
  loadData(1, true)
}

const goToBlog = (slug: string) => {
  router.push(`/app/blog/${slug}`)
}

// Lifecycle
onMounted(() => {
  if (contentStore.blogPosts.length === 0) {
    loadData(1, true)
  }
  if (contentStore.blogCategories.length === 0) {
      contentStore.loadBlogCategories()
  }
})
</script>

<style scoped>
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
