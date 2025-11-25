<template>
  <ion-page>
    <app-header 
      title="Создание встречи"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true" class="ion-padding">
      <h1 class="ion-text-center">Создание новой встречи</h1>
      <p class="ion-text-center">Этот функционал находится в разработке.</p>
      
      <!-- Здесь будет форма создания встречи -->
      
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonContent,
} from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'

</script>

<style scoped>
h1 {
  margin-top: 2rem;
  font-weight: 700;
}
p {
  color: var(--ion-color-medium);
}
</style>
