<template>
  <ion-page>
    <app-header 
      :title="newsItem?.title || 'Новость'" 
      :show-back="true"
      @back="router.back()"
    />

    <ion-content :fullscreen="true" class="news-content-wrapper">
      <!-- Загрузка -->
      <div v-if="isLoading" class="loading-container">
        <div class="loading-spinner">
          <ion-spinner name="crescent"></ion-spinner>
        </div>
        <p class="loading-text">Загружаем новость...</p>
      </div>

      <!-- Контент новости -->
      <div v-else-if="newsItem" class="news-detail">
        <!-- Hero секция с изображением -->
        <div class="news-hero">
          <div v-if="newsItem.image_url" class="hero-image">
            <img :src="newsItem.image_url" :alt="newsItem.title" />
            <div class="image-overlay"></div>
          </div>

          <!-- Заголовок и мета-информация -->
          <div class="hero-content">
            <div class="news-meta">
              <span class="news-type" :class="`type-${newsItem.type}`">
                {{ newsItem.type_label }}
              </span>
              <span class="news-priority" :class="`priority-${newsItem.priority}`">
                {{ newsItem.priority_label }}
              </span>
              <!-- Бейджи перемещены сюда -->
              <span v-if="newsItem.is_pinned" class="badge pinned-badge">
                <ion-icon :icon="pin"></ion-icon>
                <span>Закреплено</span>
              </span>
              <span v-if="newsItem.is_featured" class="badge featured-badge">
                <ion-icon :icon="star"></ion-icon>
                <span>Рекомендуем</span>
              </span>
            </div>
            
            <h1 class="news-title">{{ newsItem.title }}</h1>
            
            <!-- Автор, дата и кнопка поделиться -->
            <div class="news-author-section">
              <ion-avatar class="author-avatar">
                <img :src="newsItem.author.avatar_url" :alt="newsItem.author.name" />
              </ion-avatar>
              <div class="author-info">
                <span class="author-name">
                  {{ newsItem.is_organization_author ? newsItem.author.name : `${newsItem.author.firstname} ${newsItem.author.lastname}` }}
                </span>
                <span class="news-date">{{ newsItem.formatted_published_at }}</span>
              </div>
              
              <!-- Кнопка поделиться -->
              <div class="hero-share">
                <div class="share-dropdown">
                  <ion-button 
                    fill="clear" 
                    class="hero-share-button" 
                    @click="toggleShareDropdown($event)"
                    :class="{ 'active': showShareDropdown }"
                  >
                    <ion-icon :icon="shareOutline"></ion-icon>
                  </ion-button>
                  
                  <!-- Выпадающее меню -->
                  <div v-if="showShareDropdown" class="share-dropdown-menu">
                    <button @click="copyLink" class="share-option">
                      <ion-icon :icon="linkOutline"></ion-icon>
                      <span>Копировать ссылку</span>
                    </button>
                    
                    <div class="share-divider"></div>
                    
                    <button @click="shareOnTelegram" class="share-option">
                      <div class="social-icon telegram-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                        </svg>
                      </div>
                      <span>Telegram</span>
                    </button>
                    
                    <button @click="shareOnVK" class="share-option">
                      <div class="social-icon vk-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M21.579 6.855c.14-.465 0-.806-.662-.806h-2.193c-.558 0-.813.295-.953.619c0 0-1.115 2.719-2.695 4.482c-.51.513-.743.675-1.021.675c-.139 0-.341-.162-.341-.627V6.855c0-.558-.161-.806-.626-.806H9.642c-.348 0-.558.258-.558.504c0 .528.79.65.871 2.138v3.228c0 .707-.127.836-.407.836c-.743 0-2.551-2.729-3.624-5.853c-.209-.607-.42-.852-.98-.852H2.752c-.627 0-.752.295-.752.619c0 .582.743 3.462 3.461 7.271c1.812 2.601 4.363 4.011 6.687 4.011c1.393 0 1.565-.313 1.565-.853v-1.966c0-.626.133-.752.574-.752c.324 0 .882.164 2.183 1.417c1.486 1.486 1.732 2.153 2.567 2.153h2.192c.626 0 .939-.313.759-.931c-.197-.615-.907-1.51-1.849-2.569c-.512-.604-1.277-1.254-1.51-1.579c-.325-.419-.231-.604 0-.976c.001.001 2.672-3.761 2.95-5.04"/>
                        </svg>
                      </div>
                      <span>VK</span>
                    </button>
                    
                    <button @click="shareOnWhatsApp" class="share-option">
                      <div class="social-icon whatsapp-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                        </svg>
                      </div>
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Основной контент -->
        <div class="news-body">
          <!-- Краткое описание -->
          <div v-if="newsItem.excerpt" class="news-excerpt">
            <div class="excerpt-content">
              {{ newsItem.excerpt }}
            </div>
          </div>

          <!-- Основной текст -->
          <div class="news-text" v-html="newsItem.content"></div>

          <!-- Статистика и действия -->
          <div class="news-actions">
            <div class="actions-stats">
              <ion-button 
                fill="clear" 
                class="action-button"
                :class="{ 'active': newsItem.is_liked }"
                @click="toggleLike"
              >
                <ion-icon 
                  slot="start" 
                  :icon="newsItem.is_liked ? heart : heartOutline"
                ></ion-icon>
                <span>{{ newsItem.likes_count }}</span>
              </ion-button>
              
              <ion-button 
                fill="clear" 
                class="action-button"
                :class="{ 'active': newsItem.is_disliked }"
                @click="toggleDislike"
              >
                <ion-icon 
                  slot="start" 
                  :icon="newsItem.is_disliked ? thumbsDown : thumbsDownOutline"
                ></ion-icon>
                <span>{{ newsItem.dislikes_count }}</span>
              </ion-button>
              
              <ion-button fill="clear" class="action-button">
                <ion-icon slot="start" :icon="eyeOutline"></ion-icon>
                <span>{{ newsItem.views_count }}</span>
              </ion-button>
            </div>

            <div class="actions-share">
              <div class="share-dropdown">
                <ion-button 
                  fill="outline" 
                  class="share-button" 
                  @click="toggleShareDropdown($event)"
                  :class="{ 'active': showShareDropdown }"
                >
                  <ion-icon slot="start" :icon="shareOutline"></ion-icon>
                  Поделиться
                  <ion-icon 
                    slot="end" 
                    :icon="chevronDownOutline" 
                    class="chevron-icon"
                    :class="{ 'rotated': showShareDropdown }"
                  ></ion-icon>
                </ion-button>
                
                <!-- Выпадающее меню -->
                <div v-if="showShareDropdown" class="share-dropdown-menu">
                  <button @click="copyLink" class="share-option">
                    <ion-icon :icon="linkOutline"></ion-icon>
                    <span>Копировать ссылку</span>
                  </button>
                  
                  <div class="share-divider"></div>
                  
                  <button @click="shareOnTelegram" class="share-option">
                    <div class="social-icon telegram-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                      </svg>
                    </div>
                    <span>Telegram</span>
                  </button>
                  
                  <button @click="shareOnVK" class="share-option">
                    <div class="social-icon vk-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.579 6.855c.14-.465 0-.806-.662-.806h-2.193c-.558 0-.813.295-.953.619c0 0-1.115 2.719-2.695 4.482c-.51.513-.743.675-1.021.675c-.139 0-.341-.162-.341-.627V6.855c0-.558-.161-.806-.626-.806H9.642c-.348 0-.558.258-.558.504c0 .528.79.65.871 2.138v3.228c0 .707-.127.836-.407.836c-.743 0-2.551-2.729-3.624-5.853c-.209-.607-.42-.852-.98-.852H2.752c-.627 0-.752.295-.752.619c0 .582.743 3.462 3.461 7.271c1.812 2.601 4.363 4.011 6.687 4.011c1.393 0 1.565-.313 1.565-.853v-1.966c0-.626.133-.752.574-.752c.324 0 .882.164 2.183 1.417c1.486 1.486 1.732 2.153 2.567 2.153h2.192c.626 0 .939-.313.759-.931c-.197-.615-.907-1.51-1.849-2.569c-.512-.604-1.277-1.254-1.51-1.579c-.325-.419-.231-.604 0-.976c.001.001 2.672-3.761 2.95-5.04"/>
                      </svg>
                    </div>
                    <span>VK</span>
                  </button>
                  
                  <button @click="shareOnWhatsApp" class="share-option">
                    <div class="social-icon whatsapp-icon">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                      </svg>
                    </div>
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Ошибка -->
      <div v-else class="error-state">
        <div class="error-icon">
          <ion-icon :icon="alertCircleOutline" size="large"></ion-icon>
        </div>
        <h3 class="error-title">Новость не найдена</h3>
        <p class="error-message">Возможно, она была удалена или перемещена.</p>
        <ion-button fill="outline" @click="router.back()" class="error-button">
          Вернуться назад
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { IonPage, IonContent, IonSpinner, IonIcon, IonButton, IonAvatar } from '@ionic/vue'
import { 
  pin, 
  star, 
  heart, 
  heartOutline, 
  thumbsDown, 
  thumbsDownOutline, 
  eyeOutline,
  shareOutline,
  alertCircleOutline,
  chevronDownOutline,
  linkOutline
} from 'ionicons/icons'
import AppHeader from '@/components/AppHeader.vue'
import { contentService, type NewsItem } from '@/services/content.service'

const route = useRoute()
const router = useRouter()

// Состояние
const newsItem = ref<NewsItem | null>(null)
const isLoading = ref(false)
const showShareDropdown = ref(false)

// Загрузка новости
const loadNews = async () => {
  try {
    isLoading.value = true
    const slug = route.params.slug as string
    console.log('Загружаем новость со slug:', slug)
    newsItem.value = await contentService.getNewsBySlug(slug)
    console.log('Новость загружена:', newsItem.value)
  } catch (error: any) {
    console.error('Ошибка загрузки новости:', error)
    console.error('Детали ошибки:', error.response?.data)
    newsItem.value = null
  } finally {
    isLoading.value = false
  }
}

// Переключение лайка
const toggleLike = async () => {
  if (!newsItem.value) return
  
  try {
    if (newsItem.value.is_liked) {
      // Убираем лайк через универсальный метод
      await contentService.toggleLike(newsItem.value.id, 'App\\Models\\News', 'dislike')
      newsItem.value.is_liked = false
      newsItem.value.is_disliked = false
      newsItem.value.likes_count = Math.max(0, newsItem.value.likes_count - 1)
    } else {
      await contentService.likeNews(newsItem.value.slug)
      newsItem.value.is_liked = true
      newsItem.value.is_disliked = false
      newsItem.value.likes_count += 1
      if (newsItem.value.dislikes_count > 0) {
        newsItem.value.dislikes_count -= 1
      }
    }
  } catch (error) {
    console.error('Ошибка переключения лайка:', error)
  }
}

// Переключение дизлайка
const toggleDislike = async () => {
  if (!newsItem.value) return
  
  try {
    if (newsItem.value.is_disliked) {
      // Убираем дизлайк через универсальный метод
      await contentService.toggleLike(newsItem.value.id, 'App\\Models\\News', 'like')
      newsItem.value.is_liked = false
      newsItem.value.is_disliked = false
      newsItem.value.dislikes_count = Math.max(0, newsItem.value.dislikes_count - 1)
    } else {
      await contentService.dislikeNews(newsItem.value.slug)
      newsItem.value.is_liked = false
      newsItem.value.is_disliked = true
      newsItem.value.dislikes_count += 1
      if (newsItem.value.likes_count > 0) {
        newsItem.value.likes_count -= 1
      }
    }
  } catch (error) {
    console.error('Ошибка переключения дизлайка:', error)
  }
}

// Управление выпадающим меню поделиться
const toggleShareDropdown = (event: Event) => {
  if (!showShareDropdown.value) {
    // Рассчитываем позицию для дропдауна
    const button = event.target as HTMLElement
    const rect = button.getBoundingClientRect()
    const dropdown = document.querySelector('.share-dropdown-menu') as HTMLElement
    
    if (dropdown) {
      // Позиционируем дропдаун над кнопкой
      dropdown.style.top = `${rect.top - 10}px`
      dropdown.style.left = `${rect.right - 200}px` // выравниваем по правому краю
      
      // Проверяем, не выходит ли за границы экрана
      const viewportWidth = window.innerWidth
      if (rect.right - 200 < 10) {
        dropdown.style.left = '10px'
      }
    }
  }
  
  showShareDropdown.value = !showShareDropdown.value
}

// Копирование ссылки
const copyLink = async () => {
  showShareDropdown.value = false
  
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href)
      // Можно добавить toast уведомление
      console.log('Ссылка скопирована в буфер обмена')
    } else {
      // Fallback для старых браузеров
      const textArea = document.createElement('textarea')
      textArea.value = window.location.href
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      console.log('Ссылка скопирована в буфер обмена')
    }
  } catch (error) {
    console.error('Ошибка при копировании ссылки:', error)
  }
}

// Поделиться в Telegram
const shareOnTelegram = () => {
  showShareDropdown.value = false
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(`Посмотрите эту новость: ${newsItem.value?.title || 'Интересная новость'}`)
  window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank')
}

// Поделиться в VK
const shareOnVK = () => {
  showShareDropdown.value = false
  const url = encodeURIComponent(window.location.href)
  const title = encodeURIComponent(newsItem.value?.title || 'Интересная новость')
  const description = encodeURIComponent(newsItem.value?.excerpt || '')
  window.open(`https://vk.com/share.php?url=${url}&title=${title}&description=${description}`, '_blank')
}

// Поделиться в WhatsApp
const shareOnWhatsApp = () => {
  showShareDropdown.value = false
  const url = encodeURIComponent(window.location.href)
  const text = encodeURIComponent(`Посмотрите эту новость: ${newsItem.value?.title || 'Интересная новость'}`)
  window.open(`https://wa.me/?text=${text}%20${url}`, '_blank')
}

onMounted(() => {
  loadNews()
})
</script>

<style scoped>
/* Основные переменные */
:root {
  --news-primary: #2563eb;
  --news-primary-light: #3b82f6;
  --news-primary-dark: #1d4ed8;
  --news-secondary: #64748b;
  --news-success: #10b981;
  --news-warning: #f59e0b;
  --news-danger: #ef4444;
  --news-gray-50: #f8fafc;
  --news-gray-100: #f1f5f9;
  --news-gray-200: #e2e8f0;
  --news-gray-300: #cbd5e1;
  --news-gray-400: #94a3b8;
  --news-gray-500: #64748b;
  --news-gray-600: #475569;
  --news-gray-700: #334155;
  --news-gray-800: #1e293b;
  --news-gray-900: #0f172a;
  --news-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --news-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --news-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --news-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --news-radius: 12px;
  --news-radius-lg: 16px;
}

/* Темная тема */
@media (prefers-color-scheme: dark) {
  :root {
    --news-gray-50: #0f172a;
    --news-gray-100: #1e293b;
    --news-gray-200: #334155;
    --news-gray-300: #475569;
    --news-gray-400: #64748b;
    --news-gray-500: #94a3b8;
    --news-gray-600: #cbd5e1;
    --news-gray-700: #e2e8f0;
    --news-gray-800: #f1f5f9;
    --news-gray-900: #f8fafc;
  }
}

/* Общие стили */
.news-content-wrapper {
  --background: var(--news-gray-50);
}

/* Загрузка */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  padding: 2rem;
}

.loading-spinner {
  margin-bottom: 1rem;
}

.loading-spinner ion-spinner {
  --color: var(--news-primary);
  width: 2rem;
  height: 2rem;
}

.loading-text {
  color: var(--news-gray-500);
  font-size: 1rem;
  font-weight: 500;
  margin: 0;
}

/* Ошибка */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  padding: 3rem 2rem;
  text-align: center;
}

.error-icon {
  margin-bottom: 1.5rem;
  color: var(--news-gray-400);
}

.error-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--news-gray-800);
  margin: 0 0 0.5rem;
}

.error-message {
  color: var(--news-gray-500);
  font-size: 1rem;
  margin: 0 0 2rem;
  line-height: 1.5;
}

.error-button {
  --border-radius: var(--news-radius);
  --padding-start: 1.5rem;
  --padding-end: 1.5rem;
  --padding-top: 0.75rem;
  --padding-bottom: 0.75rem;
}

/* Основной контейнер */
.news-detail {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  border-radius: var(--news-radius-lg);
  box-shadow: var(--news-shadow-lg);
  overflow: hidden;
}

/* Hero секция */
.news-hero {
  position: relative;
}

.hero-image {
  position: relative;
  width: 100%;
  height: 500px;
  overflow: hidden;
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.hero-image:hover img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.3) 50%,
    rgba(0, 0, 0, 0.7) 100%
  );
}

/* Бейджи в мета-информации */
.badge {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  border-radius: var(--news-radius);
  font-size: 0.875rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
  box-shadow: var(--news-shadow);
}

.pinned-badge {
  background: rgba(16, 185, 129, 0.8);
  color: white;
}

.featured-badge {
  background: rgba(245, 158, 11, 0.8);
  color: white;
}

/* Hero контент */
.hero-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 2rem;
  color: white;
}

.news-meta {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.news-type,
.news-priority {
  padding: 0.375rem 0.75rem;
  border-radius: var(--news-radius);
  font-size: 0.875rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.news-type {
  background: rgba(37, 99, 235, 0.8);
  color: white;
}

.news-priority {
  background: rgba(100, 116, 139, 0.8);
  color: white;
}

.news-priority.priority-high {
  background: rgba(245, 158, 11, 0.8);
}

.news-priority.priority-urgent {
  background: rgba(239, 68, 68, 0.8);
}

.news-title {
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.news-author-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar {
  width: 3rem;
  height: 3rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-size: 1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.25rem;
}

.news-date {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
}

/* Основной контент */
.news-body {
  padding: 2rem;
}

/* Краткое описание */
.news-excerpt {
  margin-bottom: 2rem;
}

.excerpt-content {
  padding: 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  border-radius: var(--news-radius-lg);
  border-left: 6px solid var(--news-primary);
  font-size: 1.25rem;
  line-height: 1.7;
  color: var(--news-gray-800);
  font-weight: 600;
  box-shadow: var(--news-shadow-md);
  position: relative;
  overflow: hidden;
}

.excerpt-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(37, 99, 235, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%);
  pointer-events: none;
}

.excerpt-content::after {
  content: '"';
  position: absolute;
  top: 0.5rem;
  left: 1rem;
  font-size: 3rem;
  color: var(--news-primary);
  opacity: 0.3;
  font-family: serif;
  line-height: 1;
}

/* Основной текст */
.news-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--news-gray-700);
  margin-bottom: 2rem;
}

.news-text :deep(h1),
.news-text :deep(h2),
.news-text :deep(h3),
.news-text :deep(h4),
.news-text :deep(h5),
.news-text :deep(h6) {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: var(--news-gray-800);
  line-height: 1.3;
}

.news-text :deep(h1) { font-size: 1.875rem; }
.news-text :deep(h2) { font-size: 1.5rem; }
.news-text :deep(h3) { font-size: 1.25rem; }

.news-text :deep(p) {
  margin-bottom: 1.5rem;
}

.news-text :deep(ul),
.news-text :deep(ol) {
  margin-bottom: 1.5rem;
  padding-left: 1.5rem;
}

.news-text :deep(li) {
  margin-bottom: 0.5rem;
}

.news-text :deep(blockquote) {
  margin: 1.5rem 0;
  padding: 1.5rem;
  background: linear-gradient(135deg, var(--news-gray-50) 0%, var(--news-gray-100) 100%);
  border-left: 4px solid var(--news-primary);
  border-radius: 0 var(--news-radius) var(--news-radius) 0;
  font-style: italic;
  box-shadow: var(--news-shadow-sm);
}

.news-text :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: var(--news-radius);
  margin: 1.5rem 0;
  box-shadow: var(--news-shadow-md);
}

.news-text :deep(a) {
  color: var(--news-primary);
  text-decoration: none;
  font-weight: 600;
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s ease;
}

.news-text :deep(a:hover) {
  border-bottom-color: var(--news-primary);
}

/* Действия */
.news-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2rem;
  border-top: 1px solid var(--news-gray-200);
  gap: 1rem;
}

.actions-stats {
  display: flex;
  gap: 0.5rem;
}

.action-button {
  --border-radius: var(--news-radius);
  --padding-start: 0.75rem;
  --padding-end: 0.75rem;
  --padding-top: 0.5rem;
  --padding-bottom: 0.5rem;
  color: var(--news-gray-500);
  font-weight: 500;
  transition: all 0.2s ease;
}

.action-button.active {
  color: var(--news-primary);
  background: rgba(37, 99, 235, 0.1);
}

.action-button:hover {
  background: var(--news-gray-100);
  transform: translateY(-1px);
}

.action-button.active:hover {
  background: rgba(37, 99, 235, 0.15);
}

.share-button {
  --border-radius: var(--news-radius);
  --padding-start: 1rem;
  --padding-end: 1rem;
  --padding-top: 0.5rem;
  --padding-bottom: 0.5rem;
  --border-color: var(--news-primary);
  --color: var(--news-primary);
  font-weight: 600;
  transition: all 0.2s ease;
}

.share-button:hover {
  --background: var(--news-primary);
  --color: white;
  transform: translateY(-1px);
  box-shadow: var(--news-shadow-md);
}

/* Адаптивность */
@media (max-width: 768px) {
  .news-detail {
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }
  
  .hero-image {
    height: 300px;
  }
  
  .hero-content {
    padding: 1.5rem;
  }
  
  .news-title {
    font-size: 1.75rem;
  }
  
  .news-body {
    padding: 1.5rem;
  }
  
  .news-actions {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }
  
  .actions-stats {
    justify-content: center;
  }
  
  .badge {
    padding: 0.375rem 0.5rem;
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .hero-image {
    height: 250px;
  }
  
  .hero-content {
    padding: 1rem;
  }
  
  .news-title {
    font-size: 1.5rem;
  }
  
  .news-body {
    padding: 1rem;
  }
  
  .excerpt-content {
    padding: 1.5rem;
    font-size: 1.125rem;
  }
  
  .excerpt-content::after {
    font-size: 2.5rem;
    top: 0.25rem;
    left: 0.75rem;
  }
  
  .news-text {
    font-size: 1rem;
  }
}

/* Анимации */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.news-detail {
  animation: fadeInUp 0.6s ease-out;
}

.news-hero {
  animation: fadeInUp 0.8s ease-out;
}

.news-body {
  animation: fadeInUp 1s ease-out;
}

/* Темная тема */
@media (prefers-color-scheme: dark) {
  .news-detail {
    background: var(--news-gray-800);
    color: var(--news-gray-100);
  }
  
  .excerpt-content {
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    color: var(--news-gray-100);
  }
  
  .excerpt-content::before {
    background: linear-gradient(45deg, rgba(37, 99, 235, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  }
  
  .news-text :deep(blockquote) {
    background: linear-gradient(135deg, var(--news-gray-700) 0%, var(--news-gray-600) 100%);
    color: var(--news-gray-200);
  }
  
  .news-text :deep(h1),
  .news-text :deep(h2),
  .news-text :deep(h3),
  .news-text :deep(h4),
  .news-text :deep(h5),
  .news-text :deep(h6) {
    color: var(--news-gray-100);
  }
  
  .news-text {
    color: var(--news-gray-200);
  }
  
  .news-actions {
    border-top-color: var(--news-gray-600);
  }
  
  .action-button {
    color: var(--news-gray-400);
  }
  
  .action-button:hover {
    background: var(--news-gray-700);
  }
}

/* Кнопка поделиться с выпадающим меню */
.share-dropdown {
  position: relative;
}

.share-button {
  --border-radius: var(--news-radius);
  --padding-start: 1rem;
  --padding-end: 1rem;
  --padding-top: 0.5rem;
  --padding-bottom: 0.5rem;
  --border-color: var(--news-primary);
  --color: var(--news-primary);
  font-weight: 600;
  transition: all 0.2s ease;
  position: relative;
}

.share-button.active {
  --background: var(--news-primary);
  --color: white;
}

.share-button:hover {
  --background: var(--news-primary);
  --color: white;
  transform: translateY(-1px);
  box-shadow: var(--news-shadow-md);
}

.chevron-icon {
  transition: transform 0.2s ease;
}

.chevron-icon.rotated {
  transform: rotate(180deg);
}

.share-dropdown-menu {
  position: fixed;
  top: auto;
  bottom: auto;
  right: auto;
  left: auto;
  background: white;
  border: 1px solid var(--news-gray-200);
  border-radius: var(--news-radius);
  box-shadow: var(--news-shadow-lg);
  padding: 0.5rem;
  min-width: 200px;
  z-index: 10000;
  animation: slideDown 0.2s ease-out;
  transform: translateY(-100%);
  margin-top: -0.5rem;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.share-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem;
  border: none;
  background: none;
  border-radius: var(--news-radius);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--news-gray-700);
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-align: left;
}

.share-option:hover {
  background: var(--news-gray-100);
}

.share-option ion-icon {
  font-size: 1.25rem;
  color: var(--news-gray-500);
}

.social-icon {
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-icon svg {
  width: 100%;
  height: 100%;
}

.telegram-icon {
  color: #0088cc;
}

.vk-icon {
  color: #4c75a3;
}

.whatsapp-icon {
  color: #25d366;
}

.share-divider {
  height: 1px;
  background: var(--news-gray-200);
  margin: 0.25rem 0;
}

/* Адаптивность для кнопки поделиться */
@media (max-width: 768px) {
  .share-dropdown-menu {
    right: auto;
    left: 0;
    min-width: 180px;
  }
}
</style>