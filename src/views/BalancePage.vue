<template>
  <ion-page>
    <app-header 
      title="Баланс"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
      <div class="ion-padding">
        <ion-card class="balance-card">
          <ion-card-content>
            <ion-label>Текущий баланс</ion-label>
            <div class="balance-amount">{{ balance.formatted_balance }}</div>
            <ion-button expand="block">Пополнить баланс</ion-button>
          </ion-card-content>
        </ion-card>
        
        <h2 class="section-title">История транзакций</h2>

        <div v-if="isLoading">
            <ion-list>
                <ion-item v-for="n in 5" :key="n" lines="none">
                    <ion-skeleton-text animated style="width: 100%;"></ion-skeleton-text>
                </ion-item>
            </ion-list>
        </div>
        
        <ion-list v-else-if="transactions.length > 0">
          <ion-item v-for="transaction in transactions" :key="transaction.id" lines="inset">
            <ion-icon slot="start" :icon="transaction.type === 'credit' ? arrowUpCircleOutline : arrowDownCircleOutline" :color="transaction.type === 'credit' ? 'success' : 'danger'"></ion-icon>
            <ion-label>
              <h2>{{ transaction.description }}</h2>
              <p>{{ formatDate(transaction.created_at) }}</p>
            </ion-label>
            <ion-note slot="end" :color="transaction.type === 'credit' ? 'success' : 'danger'">
              {{ transaction.type === 'credit' ? '+' : '-' }} {{ transaction.amount }} ₽
            </ion-note>
          </ion-item>
        </ion-list>

        <div v-else class="empty-state">
            <ion-icon :icon="receiptOutline" class="empty-icon"></ion-icon>
            <h3 class="empty-title">Транзакций пока нет</h3>
            <p class="empty-subtitle">История ваших пополнений и платежей будет отображаться здесь.</p>
        </div>

        <ion-infinite-scroll @ionInfinite="loadMore" :disabled="!hasMorePages">
            <ion-infinite-scroll-content></ion-infinite-scroll-content>
        </ion-infinite-scroll>

      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonCard, IonCardContent, IonButton, IonLabel, IonList, IonItem, IonIcon, IonNote, IonSkeletonText, IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { balanceService } from '@/services/balance.service'
import AppHeader from '@/components/AppHeader.vue'
import { format } from 'date-fns'
import { arrowUpCircleOutline, arrowDownCircleOutline, receiptOutline } from 'ionicons/icons'
import type { Transaction } from '@/services/balance.service'

const authStore = useAuthStore()

// Состояние
const currentPage = ref(1)
const hasMorePages = ref(true)
const isLoading = ref(false)
const transactions = ref<Transaction[]>([])
const balance = ref({ balance: 0, formatted_balance: '0 ₽', currency: 'RUB' })

const user = computed(() => authStore.user)

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  return format(new Date(dateString), 'dd MMMM yyyy, HH:mm')
}

const loadData = async (page = 1, reset = false) => {
  if (reset) {
    currentPage.value = 1
    hasMorePages.value = true
    transactions.value = []
  }
  
  try {
    isLoading.value = true
    
    // Загружаем баланс (только на первой странице)
    if (page === 1) {
      balance.value = await balanceService.getCurrentBalance()
    }
    
    // Загружаем транзакции
    const response = await balanceService.getTransactions({ 
      page, 
      per_page: 15 
    })
    
    if (reset) {
      transactions.value = response.data
    } else {
      transactions.value.push(...response.data)
    }
    
    hasMorePages.value = response.pagination.current_page < response.pagination.last_page
  } catch (err) {
    console.error('Ошибка загрузки данных баланса:', err)
    hasMorePages.value = false
  } finally {
    isLoading.value = false
  }
}

const loadMore = async (event: CustomEvent) => {
  if (!hasMorePages.value) {
    (event.target as HTMLIonInfiniteScrollElement).complete()
    return
  }
  currentPage.value++
  await loadData(currentPage.value)
  ;(event.target as HTMLIonInfiniteScrollElement).complete()
}

onMounted(() => {
  loadData(1, true)
})

</script>

<style scoped>
.balance-card {
    --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-align: center;
    border-radius: 12px;
    margin-bottom: 24px;
}

.balance-card ion-label {
    opacity: 0.8;
}

.balance-amount {
    font-size: 2.5rem;
    font-weight: 700;
    margin: 8px 0 16px 0;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px 16px;
}

.empty-icon {
  font-size: 3rem;
  color: var(--ion-color-medium);
  margin-bottom: 8px;
}
</style>
