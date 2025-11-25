<template>
  <ion-page>
    <app-header 
      title="Клубы"
      :show-search="true"
      search-placeholder="Поиск клубов..."
      @search="handleSearch"
      @search-clear="handleSearchClear"
    />

    <ion-content :fullscreen="true">
      <content-filter 
        v-model="selectedSort" 
        :filters="sortOptions"
        @update:modelValue="handleSortChange"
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

      <div v-else-if="clubs.length > 0" class="clubs-container">
        <club-card
          v-for="club in clubs"
          :key="club.id"
          :item="club"
          @click="goToClub(club.slug)"
        />
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="peopleOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Клубы не найдены</h3>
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
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonThumbnail,
  IonSkeletonText,
  IonToolbar,
  IonSegment,
  IonSegmentButton,
  IonLabel
} from '@ionic/vue'
import { peopleOutline } from 'ionicons/icons'
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useContentStore } from '@/stores/content.store'
import AppHeader from '@/components/AppHeader.vue'
import ClubCard from '@/components/ClubCard.vue'
import ContentFilter from '@/components/ContentFilter.vue'

const router = useRouter()
const contentStore = useContentStore()

const searchQuery = ref('')
const selectedSort = ref('name') // Сортировка по умолчанию
const clubs = computed(() => contentStore.clubs || [])
const isLoading = computed(() => contentStore.isLoading)

const sortOptions = [
  { value: 'name', label: 'По алфавиту' },
  { value: 'participants_count', label: 'По популярности' },
  { value: 'created_at', label: 'По дате' },
]

const loadClubs = async () => {
  try {
    await contentStore.loadClubs({ 
      search: searchQuery.value || undefined,
      sort: selectedSort.value,
      order: selectedSort.value === 'name' ? 'asc' : 'desc'
    })
  } catch (err) {
    console.error('Ошибка загрузки клубов:', err)
  }
}

const handleSearch = (query: string) => {
  searchQuery.value = query
  loadClubs()
}

const handleSearchClear = () => {
  searchQuery.value = ''
  loadClubs()
}

const handleSortChange = () => {
  loadClubs()
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedSort.value = 'name'
  loadClubs()
}

const goToClub = (slug: string) => {
  router.push(`/app/club/${slug}`)
}

onMounted(() => {
  if (contentStore.clubs.length === 0) {
    loadClubs()
  }
})
</script>

<style scoped>
.clubs-container {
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
