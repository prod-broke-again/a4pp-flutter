<template>
  <ion-page>
    <app-header title="Главная"></app-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <!-- Сводка профиля -->
      <ion-card class="profile-summary-card">
        <ion-card-content>
          <div class="user-info">
            <ion-avatar>
              <img :src="user?.avatar || '/logo.png'" alt="Аватар">
            </ion-avatar>
            <ion-label>
              <h2>{{ user?.firstname }} {{ user?.lastname }}</h2>
              <p>{{ user?.role?.name || 'Пользователь' }}</p>
            </ion-label>
          </div>
          <div class="stats-grid">
            <div class="stat-item">
              <ion-label>Баланс</ion-label>
              <p class="stat-value">{{ user?.formatted_balance || '0 ₽' }}</p>
            </div>
            <div class="stat-item">
              <ion-label>Подписка</ion-label>
              <p class="stat-value" :class="{ 'active': authStore.subscription?.isActive }">
                {{ authStore.subscription?.isActive ? authStore.subscription.productName : 'Неактивна' }}
              </p>
              <p v-if="authStore.subscription?.isActive" class="stat-expiry">
                до {{ formatDate(authStore.subscription.expiresAt) }}
              </p>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <!-- Быстрые действия -->
       <div class="section-header">
        <h2 class="section-title">Быстрые действия</h2>
      </div>
       <ion-grid>
        <ion-row>
          <ion-col size="6" size-md="3" v-for="action in quickActions" :key="action.title">
             <ion-card class="action-card" button @click="router.push(action.url)">
                <ion-card-content class="ion-text-center">
                    <div class="action-icon">
                        <ion-icon :icon="action.icon"></ion-icon>
                    </div>
                    <ion-label>{{ action.title }}</ion-label>
                </ion-card-content>
            </ion-card>
          </ion-col>
        </ion-row>
      </ion-grid>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { IonPage, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon, IonLabel, IonAvatar } from '@ionic/vue'
import { useAuthStore } from '@/stores/auth.store'
import AppHeader from '@/components/AppHeader.vue'
import { playCircleOutline, libraryOutline, peopleCircleOutline, calendarOutline } from 'ionicons/icons'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'

const router = useRouter()
const authStore = useAuthStore()

// Геттеры
const user = computed(() => authStore.user)

const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), 'dd.MM.yyyy', { locale: ru })
  } catch {
    return dateString
  }
}

const quickActions = [
    { title: 'Видео', icon: playCircleOutline, url: '/app/videos' },
    { title: 'Курсы', icon: libraryOutline, url: '/app/courses' },
    { title: 'Клубы', icon: peopleCircleOutline, url: '/app/clubs' },
    { title: 'Встречи', icon: calendarOutline, url: '/app/meetings' },
]
</script>

<style scoped>
.profile-summary-card {
  margin-bottom: 24px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.user-info ion-avatar {
  width: 56px;
  height: 56px;
}
.user-info h2 {
  font-weight: 600;
  margin: 0;
}
.user-info p {
  color: var(--ion-color-medium);
}
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  border-top: 1px solid var(--ion-color-step-150);
  padding-top: 16px;
}
.stat-item ion-label {
  color: var(--ion-color-medium);
  font-size: 0.9rem;
}
.stat-value {
  font-weight: 600;
  font-size: 1.1rem;
  margin: 4px 0 0 0;
}

.section-header {
  margin-bottom: 16px;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
}

.action-card {
    --inner-padding: 0;
}

.action-card ion-card-content {
    padding: 16px;
}

.action-icon {
    width: 56px;
    height: 56px;
    border-radius: 12px;
    background-color: var(--ion-color-light);
    color: var(--ion-color-primary);
    font-size: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 12px auto;
    transition: all 0.2s ease-in-out;
}

.action-card:hover .action-icon {
    transform: scale(1.1);
    background-color: var(--ion-color-primary);
    color: var(--ion-color-primary-contrast);
}

@media (prefers-color-scheme: dark) {
  .action-icon {
    background-color: var(--ion-color-dark-shade);
  }
}

.stat-value.active {
  color: var(--ion-color-success);
}

.stat-expiry {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
  margin: 2px 0 0 0;
}
</style>

