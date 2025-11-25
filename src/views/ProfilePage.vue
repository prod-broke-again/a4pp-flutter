<template>
  <ion-page>
    <app-header title="Профиль"></app-header>
    <ion-content :fullscreen="true">
      <div class="profile-header">
        <div class="header-background"></div>
        <div class="avatar-section">
          <ion-avatar @click="editAvatar">
            <img :src="user?.avatar || '/logo.png'" alt="Аватар">
            <div class="edit-icon">
              <ion-icon :icon="cameraOutline"></ion-icon>
            </div>
          </ion-avatar>
          <h1 class="profile-name">{{ user?.firstname }} {{ user?.lastname }}</h1>
          <p class="profile-email">{{ user?.email }}</p>
          <ion-badge v-if="user?.role" :color="user.role.name === 'Администратор' ? 'danger' : 'primary'">{{ user.role.name }}</ion-badge>
        </div>
      </div>

      <div class="ion-padding">
        <!-- Статистика -->
        <ion-grid>
          <ion-row class="ion-justify-content-center">
            <ion-col size="4" class="ion-text-center">
              <div class="stat-value">12</div>
              <div class="stat-label">Курсов</div>
            </ion-col>
            <ion-col size="4" class="ion-text-center">
              <div class="stat-value">45</div>
              <div class="stat-label">Видео</div>
            </ion-col>
            <ion-col size="4" class="ion-text-center">
              <div class="stat-value">3</div>
              <div class="stat-label">Клубов</div>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- Меню -->
        <ion-list :inset="true">
          <ion-item-group>
            <ion-item-divider>
              <ion-label>Аккаунт</ion-label>
            </ion-item-divider>
            <ion-item button @click="editProfile">
              <ion-icon slot="start" :icon="personOutline"></ion-icon>
              <ion-label>Редактировать профиль</ion-label>
            </ion-item>
            <ion-item button @click="changePassword">
              <ion-icon slot="start" :icon="lockClosedOutline"></ion-icon>
              <ion-label>Сменить пароль</ion-label>
            </ion-item>
             <ion-item button @click="goToNotifications">
              <ion-icon slot="start" :icon="notificationsOutline"></ion-icon>
              <ion-label>Уведомления</ion-label>
              <ion-badge slot="end" color="danger" v-if="unreadNotificationsCount > 0">{{ unreadNotificationsCount }}</ion-badge>
            </ion-item>
          </ion-item-group>
          
          <ion-item-group>
             <ion-item-divider>
              <ion-label>Контент</ion-label>
            </ion-item-divider>
             <ion-item button @click="goToFavorites">
              <ion-icon slot="start" :icon="heartOutline"></ion-icon>
              <ion-label>Избранное</ion-label>
            </ion-item>
          </ion-item-group>

          <ion-item-group>
             <ion-item-divider>
              <ion-label>Поддержка</ion-label>
            </ion-item-divider>
             <ion-item button @click="goToHelp">
              <ion-icon slot="start" :icon="helpCircleOutline"></ion-icon>
              <ion-label>Помощь</ion-label>
            </ion-item>
             <ion-item lines="none" button @click="goToAbout">
              <ion-icon slot="start" :icon="informationCircleOutline"></ion-icon>
              <ion-label>О приложении</ion-label>
            </ion-item>
          </ion-item-group>
        </ion-list>
        
        <ion-button expand="block" color="danger" fill="outline" @click="handleLogout" class="logout-button">
          <ion-icon slot="start" :icon="logOutOutline"></ion-icon>
          Выйти
        </ion-button>
      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonAvatar, IonBadge, IonGrid, IonRow, IonCol, IonList, IonItemGroup, IonItemDivider, IonItem, IonLabel, IonIcon, IonButton } from '@ionic/vue'
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import AppHeader from '@/components/AppHeader.vue'
import { cameraOutline, personOutline, lockClosedOutline, notificationsOutline, heartOutline, helpCircleOutline, informationCircleOutline, logOutOutline } from 'ionicons/icons'

const router = useRouter()
const authStore = useAuthStore()

// Геттеры
const user = computed(() => authStore.user)
const unreadNotificationsCount = computed(() => authStore.unreadNotificationsCount || 0)

// Методы
const editAvatar = () => {
  console.log('Редактирование аватара')
  // TODO: Реализовать загрузку аватара
}

const editProfile = () => {
  // TODO: Создать страницу редактирования профиля
  console.log('Переход на страницу редактирования профиля')
}

const changePassword = () => {
  // TODO: Создать страницу смены пароля
  console.log('Переход на страницу смены пароля')
}

const goToNotifications = () => {
  // TODO: Создать страницу уведомлений
  console.log('Переход на страницу уведомлений')
}

const goToFavorites = () => {
  // TODO: Создать страницу избранного
  console.log('Переход на страницу избранного')
}

const goToHelp = () => {
  // TODO: Создать страницу помощи
  console.log('Переход на страницу помощи')
}

const goToAbout = () => {
    // TODO: Создать страницу "О приложении"
    console.log('Переход на страницу "О приложении"')
}


const handleLogout = async () => {
  try {
    await authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Ошибка выхода:', error)
  }
}

// Жизненный цикл
onMounted(async () => {
  try {
    if (!authStore.user) {
        await authStore.loadProfile()
    }
  } catch (error) {
    console.error('Ошибка загрузки профиля:', error)
  }
})
</script>

<style scoped>
.profile-header {
  position: relative;
  text-align: center;
  padding: 24px 16px;
  color: white;
  min-height: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.header-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  z-index: -1;
  border-radius: 0 0 30px 30px;
}

.avatar-section {
  position: relative;
}

.avatar-section ion-avatar {
  width: 100px;
  height: 100px;
  border: 4px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  margin-bottom: 12px;
  position: relative;
}

.avatar-section .edit-icon {
  position: absolute;
  bottom: 0;
  right: 0;
  background: white;
  color: #667eea;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  cursor: pointer;
}

.profile-name {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.profile-email {
  opacity: 0.8;
  margin: 4px 0 8px 0;
}

.stat-value {
    font-size: 1.8rem;
    font-weight: 700;
    color: #667eea;
}

.stat-label {
    font-size: 0.9rem;
    color: var(--ion-color-medium);
}

.logout-button {
    margin-top: 24px;
}

ion-list {
    background: transparent;
}
</style>
