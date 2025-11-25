<template>
  <ion-page>
    <app-header 
      title="Встречи"
      :show-search="true"
      search-placeholder="Поиск встреч..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
    />

    <ion-content :fullscreen="true">
      <content-filter 
        v-model="selectedFilter" 
        :filters="filterOptions"
        @update:modelValue="handleFilterChange"
      />
      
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

      <div v-else-if="meetings.length > 0" class="ion-padding">
        <ion-list>
           <content-card
            v-for="meeting in meetings"
            :key="meeting.id"
            :item="meeting"
            item-type="meeting"
            @click="goToMeeting(meeting.slug)"
          />
        </ion-list>
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="calendarOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Встречи не найдены</h3>
        <p class="empty-subtitle">Попробуйте изменить фильтры или поисковый запрос.</p>
        <ion-button fill="outline" @click="resetFilters">Сбросить фильтры</ion-button>
      </div>

    </ion-content>
    
    <ion-fab vertical="bottom" horizontal="end" slot="fixed">
      <ion-fab-button @click="goToCreateMeeting">
        <ion-icon :icon="add"></ion-icon>
      </ion-fab-button>
    </ion-fab>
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
  IonFab,
  IonFabButton
} from '@ionic/vue'
import { calendarOutline, add } from 'ionicons/icons'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content.store'
import AppHeader from '@/components/AppHeader.vue'
import ContentCard from '@/components/ContentCard.vue'
import ContentFilter from '@/components/ContentFilter.vue'

const router = useRouter()
const contentStore = useContentStore()

const searchQuery = ref('')
const selectedFilter = ref('upcoming')
const meetings = computed(() => contentStore.meetings || [])
const isLoading = computed(() => contentStore.isLoading)

const filterOptions = [
  { value: 'upcoming', label: 'Предстоящие' },
  { value: 'past', label: 'Прошедшие' },
  { value: 'registered', label: 'Я участвую' },
]

const loadMeetings = async () => {
  try {
    // TODO: Добавить фильтрацию, когда API будет это поддерживать
    await contentStore.loadMeetings({ search: searchQuery.value || undefined })
  } catch (err) {
    console.error('Ошибка загрузки встреч:', err)
  }
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  loadMeetings()
}

const handleSearchClear = () => {
  searchQuery.value = ''
  loadMeetings()
}

const handleFilterChange = () => {
  loadMeetings()
}

const resetFilters = () => {
  selectedFilter.value = 'upcoming'
  searchQuery.value = ''
  loadMeetings()
}

const goToMeeting = (slug: string) => {
  router.push(`/app/meeting/${slug}`)
}

const goToCreateMeeting = () => {
  router.push('/app/meetings/create')
}

onMounted(() => {
  if (contentStore.meetings.length === 0) {
    loadMeetings()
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
