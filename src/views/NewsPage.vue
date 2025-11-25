<template>
  <ion-page>
    <app-header 
      title="Новости"
      :show-search="true"
      search-placeholder="Поиск новостей..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
    />

    <ion-content :fullscreen="true">
      <!-- Фильтры -->
      <div class="filters-section">
        <ion-segment v-model="filters.type" @ionChange="() => loadNews()">
          <ion-segment-button value="">
            <ion-label>Все</ion-label>
          </ion-segment-button>
          <ion-segment-button value="announcement">
            <ion-label>Объявления</ion-label>
          </ion-segment-button>
          <ion-segment-button value="update">
            <ion-label>Обновления</ion-label>
          </ion-segment-button>
          <ion-segment-button value="event">
            <ion-label>События</ion-label>
          </ion-segment-button>
          <ion-segment-button value="general">
            <ion-label>Новости</ion-label>
          </ion-segment-button>
        </ion-segment>
      </div>

      <!-- Список новостей -->
      <div v-if="isLoading" class="loading-container">
        <ion-spinner name="crescent"></ion-spinner>
        <p>Загрузка новостей...</p>
      </div>

      <div v-else-if="news.length === 0" class="empty-state">
        <ion-icon :icon="newspaperOutline" size="large"></ion-icon>
        <h3>Новостей пока нет</h3>
        <p>Следите за обновлениями!</p>
      </div>

      <div v-else class="news-list">
        <div v-for="newsItem in news" :key="newsItem.id" class="news-card" @click="goToNewsDetail(newsItem.slug)">
          <div class="news-image" v-if="newsItem.image_url">
            <img :src="newsItem.image_url" :alt="newsItem.title" />
            <div v-if="newsItem.is_pinned" class="pinned-badge">
              <ion-icon :icon="pin"></ion-icon>
            </div>
            <div v-if="newsItem.is_featured" class="featured-badge">
              <ion-icon :icon="star"></ion-icon>
            </div>
          </div>
          
          <div class="news-content">
            <div class="news-header">
              <h3 class="news-title">{{ newsItem.title }}</h3>
              <div class="news-meta">
                <span class="news-type" :class="`type-${newsItem.type}`">
                  {{ newsItem.type_label }}
                </span>
                <span class="news-priority" :class="`priority-${newsItem.priority}`">
                  {{ newsItem.priority_label }}
                </span>
              </div>
            </div>
            
            <p class="news-excerpt">{{ newsItem.excerpt }}</p>
            
            <div class="news-footer">
              <div class="news-author">
                <ion-avatar>
                  <img :src="newsItem.author.avatar_url" :alt="newsItem.author.name" />
                </ion-avatar>
                <div class="author-info">
                  <span class="author-name">
                    {{ newsItem.is_organization_author ? newsItem.author.name : `${newsItem.author.firstname} ${newsItem.author.lastname}` }}
                  </span>
                  <span class="news-date">{{ newsItem.formatted_published_at }}</span>
                </div>
              </div>
              
              <div class="news-stats" @click.stop>
                <ion-button fill="clear" size="small" @click="toggleLike(newsItem)">
                  <ion-icon 
                    slot="icon-only" 
                    :icon="newsItem.is_liked ? heart : heartOutline"
                    :color="newsItem.is_liked ? 'danger' : 'medium'"
                  ></ion-icon>
                  {{ newsItem.likes_count }}
                </ion-button>
                <ion-button fill="clear" size="small" @click="toggleDislike(newsItem)">
                  <ion-icon 
                    slot="icon-only" 
                    :icon="newsItem.is_disliked ? thumbsDown : thumbsDownOutline"
                    :color="newsItem.is_disliked ? 'danger' : 'medium'"
                  ></ion-icon>
                  {{ newsItem.dislikes_count }}
                </ion-button>
                <ion-button fill="clear" size="small">
                  <ion-icon slot="icon-only" :icon="eyeOutline"></ion-icon>
                  {{ newsItem.views_count }}
                </ion-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Пагинация -->
      <div v-if="pagination.last_page > 1" class="pagination">
        <ion-button 
          fill="outline" 
          :disabled="pagination.current_page === 1"
          @click="loadNews(pagination.current_page - 1)"
        >
          Назад
        </ion-button>
        <span class="page-info">
          {{ pagination.current_page }} из {{ pagination.last_page }}
        </span>
        <ion-button 
          fill="outline" 
          :disabled="pagination.current_page === pagination.last_page"
          @click="loadNews(pagination.current_page + 1)"
        >
          Вперед
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { IonPage, IonContent, IonSpinner, IonIcon, IonButton, IonAvatar, IonSegment, IonSegmentButton, IonLabel } from '@ionic/vue'
import { 
  newspaperOutline, 
  pin, 
  star, 
  heart, 
  heartOutline, 
  thumbsDown, 
  thumbsDownOutline, 
  eyeOutline 
} from 'ionicons/icons'
import AppHeader from '@/components/AppHeader.vue'
import { contentService, type NewsItem } from '@/services/content.service'

const router = useRouter()

// Состояние
const news = ref<NewsItem[]>([])
const isLoading = ref(false)
const pagination = ref({
  current_page: 1,
  last_page: 1,
  per_page: 15,
  total: 0,
  from: 1,
  to: 15
} as any)

// Фильтры
const filters = reactive({
  search: '',
  type: '',
  priority: '',
  featured: false,
  pinned: false,
  sort: 'published_at',
  order: 'desc',
  page: 1
})

// Загрузка новостей
const loadNews = async (page = 1) => {
  try {
    isLoading.value = true
    filters.page = page
    
    const params = {
      page: filters.page,
      per_page: 15,
      ...(filters.search && { search: filters.search }),
      ...(filters.type && { type: filters.type }),
      ...(filters.priority && { priority: filters.priority }),
      ...(filters.featured && { featured: filters.featured }),
      ...(filters.pinned && { pinned: filters.pinned }),
      sort: filters.sort,
      order: filters.order
    }

    const response = await contentService.getNews(params)
    news.value = response.data
    pagination.value = response.pagination
  } catch (error) {
    console.error('Ошибка загрузки новостей:', error)
  } finally {
    isLoading.value = false
  }
}

// Переключение лайка
const toggleLike = async (newsItem: NewsItem) => {
  try {
    if (newsItem.is_liked) {
      // Убираем лайк через универсальный метод
      await contentService.toggleLike(newsItem.id, 'App\\Models\\News', 'dislike')
      newsItem.is_liked = false
      newsItem.is_disliked = false
      newsItem.likes_count = Math.max(0, newsItem.likes_count - 1)
    } else {
      await contentService.likeNews(newsItem.slug)
      newsItem.is_liked = true
      newsItem.is_disliked = false
      newsItem.likes_count += 1
      if (newsItem.dislikes_count > 0) {
        newsItem.dislikes_count -= 1
      }
    }
  } catch (error) {
    console.error('Ошибка переключения лайка:', error)
  }
}

// Переключение дизлайка
const toggleDislike = async (newsItem: NewsItem) => {
  try {
    if (newsItem.is_disliked) {
      // Убираем дизлайк через универсальный метод
      await contentService.toggleLike(newsItem.id, 'App\\Models\\News', 'like')
      newsItem.is_liked = false
      newsItem.is_disliked = false
      newsItem.dislikes_count = Math.max(0, newsItem.dislikes_count - 1)
    } else {
      await contentService.dislikeNews(newsItem.slug)
      newsItem.is_liked = false
      newsItem.is_disliked = true
      newsItem.dislikes_count += 1
      if (newsItem.likes_count > 0) {
        newsItem.likes_count -= 1
      }
    }
  } catch (error) {
    console.error('Ошибка переключения дизлайка:', error)
  }
}

// Переход к детальной странице новости
const goToNewsDetail = (slug: string) => {
  router.push(`/app/news/${slug}`)
}

// Обработка поиска
const handleSearch = (query: string) => {
  filters.search = query
  loadNews()
}

const handleSearchClear = () => {
  filters.search = ''
  loadNews()
}

onMounted(() => {
  loadNews()
})
</script>

<style scoped>
.filters-section {
  margin-bottom: 24px;
  padding: 0 16px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: var(--ion-color-medium);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  color: var(--ion-color-medium);
}

.empty-state h3 {
  margin: 16px 0 8px;
  color: var(--ion-color-dark);
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 16px;
}

.news-card {
  background: var(--ion-color-light);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.news-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.news-card:active {
  transform: translateY(0);
}

.news-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pinned-badge,
.featured-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: var(--ion-color-primary);
  color: white;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.featured-badge {
  background: var(--ion-color-warning);
  top: 48px;
}

.news-content {
  padding: 16px;
}

.news-header {
  margin-bottom: 12px;
}

.news-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 8px;
  line-height: 1.4;
}

.news-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.news-type,
.news-priority {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.news-type {
  background: var(--ion-color-primary-tint);
  color: var(--ion-color-primary-shade);
}

.news-priority {
  background: var(--ion-color-secondary-tint);
  color: var(--ion-color-secondary-shade);
}

.news-priority.priority-high {
  background: var(--ion-color-danger-tint);
  color: var(--ion-color-danger-shade);
}

.news-priority.priority-urgent {
  background: var(--ion-color-danger);
  color: white;
}

.news-excerpt {
  color: var(--ion-color-medium-shade);
  line-height: 1.5;
  margin: 0 0 16px;
}

.news-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.news-author {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.news-author ion-avatar {
  width: 32px;
  height: 32px;
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 0.9rem;
  font-weight: 500;
}

.news-date {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
}

.news-stats {
  display: flex;
  gap: 4px;
}

.news-stats ion-button {
  --padding-start: 4px;
  --padding-end: 4px;
  font-size: 0.8rem;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  padding: 16px;
}

.page-info {
  font-size: 0.9rem;
  color: var(--ion-color-medium);
}

@media (prefers-color-scheme: dark) {
  .news-card {
    background: var(--ion-color-dark-shade);
  }
  
  .empty-state h3 {
    color: var(--ion-color-light);
  }
}
</style>
