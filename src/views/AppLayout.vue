<template>
  <ion-split-pane content-id="main-content">
    <ion-menu content-id="main-content" type="overlay">
      <ion-content>
        <div class="menu-header">
          <div class="user-info">
            <ion-avatar>
              <img :src="authStore.user?.avatar || '/logo.png'" alt="User Avatar">
            </ion-avatar>
            <ion-label>
              <h2>{{ authStore.user?.firstname || 'Гость' }}</h2>
              <p>{{ authStore.user?.email || '' }}</p>
            </ion-label>
          </div>
        </div>

        <ion-list id="inbox-list">
          <ion-menu-toggle auto-hide="false" v-for="(p, i) in appPages" :key="i">
            <ion-item @click="selectedIndex = i" router-direction="root" :router-link="p.url" lines="none"
              :detail="false" class="hydrated" :class="{ selected: selectedIndex === i }">
              <ion-icon aria-hidden="true" slot="start" :ios="p.iosIcon" :md="p.mdIcon"></ion-icon>
              <ion-label>{{ p.title }}</ion-label>
            </ion-item>
          </ion-menu-toggle>
        </ion-list>

      </ion-content>
      <ion-footer class="menu-footer">
        <ion-item @click="authStore.logout()" lines="none" :detail="false" button>
          <ion-icon slot="start" :icon="logOutOutline" color="danger"></ion-icon>
          <ion-label color="danger">Выход</ion-label>
        </ion-item>
      </ion-footer>
    </ion-menu>
    <ion-router-outlet id="main-content"></ion-router-outlet>
  </ion-split-pane>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonSplitPane,
  IonAvatar,
  IonFooter
} from '@ionic/vue';
import { ref } from 'vue';
import {
  homeOutline,
  playCircleOutline,
  libraryOutline,
  peopleCircleOutline,
  calendarOutline,
  newspaperOutline,
  personCircleOutline,
  walletOutline,
  diamondOutline,
  logOutOutline,
  home,
  playCircle,
  library,
  peopleCircle,
  calendar,
  newspaper,
  personCircle,
  wallet,
  diamond,
  megaphoneOutline,
  megaphone
} from 'ionicons/icons';
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();

const selectedIndex = ref(0);
const appPages = [
  { title: 'Главная', url: '/app/home', iosIcon: homeOutline, mdIcon: home },
  { title: 'Видео', url: '/app/videos', iosIcon: playCircleOutline, mdIcon: playCircle },
  { title: 'Курсы', url: '/app/courses', iosIcon: libraryOutline, mdIcon: library },
  { title: 'Клубы', url: '/app/clubs', iosIcon: peopleCircleOutline, mdIcon: peopleCircle },
  { title: 'Встречи', url: '/app/meetings', iosIcon: calendarOutline, mdIcon: calendar },
  { title: 'Новости', url: '/app/news', iosIcon: megaphoneOutline, mdIcon: megaphone },
  { title: 'Блог', url: '/app/blog', iosIcon: newspaperOutline, mdIcon: newspaper },
  { title: 'Профиль', url: '/app/profile', iosIcon: personCircleOutline, mdIcon: personCircle },
  { title: 'Баланс', url: '/app/balance', iosIcon: walletOutline, mdIcon: wallet },
  { title: 'Подписки', url: '/app/subscriptions', iosIcon: diamondOutline, mdIcon: diamond },
];

const path = window.location.pathname.split('app/')[1];
if (path !== undefined) {
  selectedIndex.value = appPages.findIndex(page => page.url.toLowerCase().startsWith(`/app/${path.toLowerCase()}`));
}
</script>

<style scoped>
ion-menu::part(container) {
  --background: var(--ion-color-light);
}

.menu-header {
  padding: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info ion-avatar {
  width: 56px;
  height: 56px;
}

.user-info h2 {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  color: var(--ion-text-color);
}

.user-info p {
  font-size: 0.8rem;
  margin: 0;
  color: var(--ion-color-medium-shade);
}

ion-list {
  padding: 0 16px;
}

ion-item {
  --border-radius: 8px;
  --padding-start: 16px;
  --padding-end: 16px;
  --inner-padding-end: 16px;
  margin-bottom: 8px;
}

ion-item.selected {
  --background: var(--ion-color-primary);
  --color: var(--ion-color-primary-contrast);
}

ion-item.selected ion-icon {
  color: var(--ion-color-primary-contrast);
}

.menu-footer {
  padding: 8px 16px;
  background: transparent;
}
.menu-footer ion-item {
  --background: transparent;
}

.menu-footer ion-label[color="danger"] {
  color: var(--ion-color-danger) !important;
}

@media (prefers-color-scheme: dark) {
  ion-menu::part(container) {
    --background: var(--ion-color-dark);
  }
  .user-info p {
    color: var(--ion-color-medium-tint);
  }
   ion-item:not(.selected):hover {
    --background: var(--ion-color-dark-tint);
  }
   .menu-footer ion-item:hover {
    --background: var(--ion-color-dark-tint);
  }
}

</style>
