<template>
  <ion-page>
    <app-header 
      title="Подписки"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
      <div v-if="isLoading" class="ion-padding">
        <ion-list>
          <ion-item v-for="n in 3" :key="n" lines="none">
            <ion-skeleton-text animated style="height: 150px; border-radius: 12px;"></ion-skeleton-text>
          </ion-item>
        </ion-list>
      </div>

      <div v-else class="ion-padding">
        <!-- Текущая подписка -->
        <ion-card class="current-subscription-card" v-if="currentSubscription">
          <ion-card-header>
            <ion-card-title>{{ currentSubscription.product.name }}</ion-card-title>
            <ion-badge :color="currentSubscription.status === 'active' ? 'success' : 'warning'">
              {{ currentSubscription.status === 'active' ? 'Активна' : 'Неактивна' }}
            </ion-badge>
          </ion-card-header>
          <ion-card-content>
            <p>Действительна до: {{ formatDate(currentSubscription.expires_at) }}</p>
            <ion-progress-bar :value="0.7"></ion-progress-bar>
          </ion-card-content>
        </ion-card>
        <ion-card class="no-subscription-card" v-else>
           <ion-card-content class="ion-text-center">
             <ion-icon :icon="diamondOutline" class="empty-icon"></ion-icon>
             <h2>Нет активной подписки</h2>
             <p>Выберите один из тарифов ниже, чтобы получить доступ ко всем возможностям.</p>
           </ion-card-content>
        </ion-card>

        <!-- Доступные тарифы -->
        <h2 class="section-title">Доступные тарифы</h2>
        <ion-list>
          <ion-card v-for="product in products" :key="product.id" class="product-card">
            <ion-card-header>
              <ion-card-title>{{ product.name }}</ion-card-title>
              <div class="price">
                {{ product.formatted_price }} <span>/ месяц</span>
              </div>
            </ion-card-header>
            <ion-card-content>
              <ul class="features-list">
                <li v-for="feature in product.features" :key="feature">
                  <ion-icon :icon="checkmarkCircleOutline" color="success"></ion-icon>
                  {{ feature }}
                </li>
              </ul>
              <ion-button expand="block" fill="outline">Выбрать тариф</ion-button>
            </ion-card-content>
          </ion-card>
        </ion-list>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonList, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonProgressBar, IonIcon, IonButton } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { subscriptionService } from '@/services/subscription.service'
import AppHeader from '@/components/AppHeader.vue'
import { format } from 'date-fns'
import { diamondOutline, checkmarkCircleOutline } from 'ionicons/icons'
import type { SubscriptionProduct, Subscription } from '@/services/subscription.service'
import type { UserSubscriptionStatus } from '@/types/domain/subscription.types'

const authStore = useAuthStore()

// Состояние
const isLoading = ref(false)
const products = ref<SubscriptionProduct[]>([])

// Маппер для преобразования UserSubscriptionStatus в Subscription
const mapSubscription = (subStatus: UserSubscriptionStatus | null): Subscription | null => {
  if (!subStatus || !subStatus.isActive) return null
  
  return {
    id: subStatus.subscription.id,
    status: subStatus.subscription.status,
    amount: parseFloat(subStatus.subscription.amount),
    currency: 'RUB', // Предполагаем валюту, так как ее нет в UserSubscriptionStatus
    starts_at: '', // Этой информации нет, оставляем пустым
    expires_at: subStatus.subscription.expires_at,
    product: {
      id: subStatus.product.id,
      name: subStatus.product.name,
      slug: '', // Этой информации нет
      level: subStatus.level,
      features: subStatus.product.features,
    },
    created_at: '', // Этой информации нет
    updated_at: '', // Этой информации нет
  }
}

const currentSubscription = computed(() => mapSubscription(authStore.userSubscription))

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  return format(new Date(dateString), 'dd MMMM yyyy')
}

const loadData = async () => {
  try {
    isLoading.value = true
    
    // Загружаем продукты подписки
    products.value = await subscriptionService.getProducts()
    
    // Текущая подписка уже загружена в authStore
    // currentSubscription.value = await subscriptionService.getCurrentSubscription()
  } catch (error) {
    console.error('Ошибка загрузки данных подписки:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 24px 0 16px 0;
}
.current-subscription-card, .no-subscription-card, .product-card {
  --background: #fff;
  border-radius: 12px;
  margin-bottom: 16px;
}
.current-subscription-card ion-card-header, .product-card ion-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.no-subscription-card .empty-icon {
  font-size: 3.5rem;
  color: var(--ion-color-medium);
  margin-bottom: 8px;
}
.price {
  font-size: 1.5rem;
  font-weight: 700;
}
.price span {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--ion-color-medium);
}
.features-list {
  list-style: none;
  padding: 0;
  margin: 16px 0;
}
.features-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.features-list ion-icon {
  font-size: 1.3rem;
}
</style>
