<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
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
</style>
