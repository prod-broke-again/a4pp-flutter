<template>
  <ion-header class="ion-no-border">
    <ion-toolbar>
      <ion-buttons slot="start">
        <ion-menu-button v-if="!showBackButton"></ion-menu-button>
        <ion-button v-if="showBackButton" @click="goBack">
          <ion-icon :icon="arrowBack" />
        </ion-button>
      </ion-buttons>

      <ion-title>{{ title }}</ion-title>
      
      <ion-buttons slot="end">
        <ion-button v-if="showNotifications" @click="goToNotifications">
          <ion-icon :icon="notificationsOutline" />
          <ion-badge v-if="notificationCount > 0" color="danger" class="notification-badge">
            {{ notificationCount }}
          </ion-badge>
        </ion-button>

        <ion-button v-if="showSearch" @click="toggleSearch">
          <ion-icon :icon="searchOutline" />
        </ion-button>

        <ion-button v-if="showProfile" @click="goToProfile">
          <ion-avatar v-if="user?.avatar" class="profile-avatar">
            <img :src="user.avatar" :alt="user.firstname || 'Пользователь'" />
          </ion-avatar>
          <ion-icon v-else :icon="personCircleOutline" />
        </ion-button>
      </ion-buttons>
    </ion-toolbar>
    
    <ion-toolbar v-if="isSearchVisible">
      <ion-searchbar
        v-model="searchQuery"
        :placeholder="searchPlaceholder"
        @ionInput="onSearchInput"
        @ionClear="onSearchClear"
        show-clear-button="focus"
        :debounce="300"
      />
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonButtons, 
  IonButton, 
  IonIcon, 
  IonAvatar, 
  IonBadge,
  IonSearchbar,
  IonMenuButton
} from '@ionic/vue'
import { 
  arrowBack, 
  notificationsOutline, 
  searchOutline, 
  personCircleOutline, 
} from 'ionicons/icons'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

interface Props {
  title: string
  showBackButton?: boolean
  showNotifications?: boolean
  showSearch?: boolean
  showProfile?: boolean
  searchPlaceholder?: string
  notificationCount?: number
}

withDefaults(defineProps<Props>(), {
  showBackButton: false,
  showNotifications: true,
  showSearch: false,
  showProfile: true,
  searchPlaceholder: 'Поиск...',
  notificationCount: 0
})

const emit = defineEmits<{
  search: [query: string]
  searchClear: []
}>()

const router = useRouter()
const authStore = useAuthStore()

// Состояние
const isSearchVisible = ref(false)
const searchQuery = ref('')

// Геттеры
const user = computed(() => authStore.user)

// Методы
const goBack = () => {
  router.back()
}

const goToNotifications = () => {
  // TODO: Реализовать страницу уведомлений
  console.log('Переход к уведомлениям')
}

const goToProfile = () => {
  router.push('/app/profile')
}

const toggleSearch = () => {
  isSearchVisible.value = !isSearchVisible.value
  if (!isSearchVisible.value) {
    searchQuery.value = ''
    emit('searchClear')
  }
}

const onSearchInput = (event: CustomEvent) => {
  const query = event.detail.value
  searchQuery.value = query
  emit('search', query)
}

const onSearchClear = () => {
  searchQuery.value = ''
  emit('searchClear')
}
</script>

<style scoped>
ion-toolbar {
  --background: var(--ion-color-light);
}

@media (prefers-color-scheme: dark) {
  ion-toolbar {
    --background: var(--ion-color-dark-shade);
  }
}

ion-title {
  font-weight: 600;
}

.profile-avatar {
  width: 28px;
  height: 28px;
}

.notification-badge {
    position: absolute;
    top: 8px;
    right: 2px;
    font-size: 10px;
    --padding-start: 4px;
    --padding-end: 4px;
}
</style>
