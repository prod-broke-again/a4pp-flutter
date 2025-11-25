<template>
  <ion-page>
    <app-header 
      :title="post?.title || 'Статья'"
      :show-back-button="true"
    />
    <ion-content :fullscreen="true">
       <div v-if="isLoading" class="ion-padding">
         <ion-skeleton-text animated style="height: 200px; border-radius: 16px; margin-bottom: 16px;"></ion-skeleton-text>
         <h1><ion-skeleton-text animated style="width: 80%;"></ion-skeleton-text></h1>
         <p><ion-skeleton-text animated></ion-skeleton-text></p>
         <p><ion-skeleton-text animated style="width: 60%;"></ion-skeleton-text></p>
      </div>

      <div v-else-if="post">
        <div class="post-image-container">
          <img v-if="post.thumbnail" :src="post.thumbnail" :alt="post.title" class="post-image" />
           <div v-else class="image-placeholder">
            <ion-icon :icon="newspaperOutline" class="placeholder-icon"></ion-icon>
          </div>
          <div class="image-overlay"></div>
        </div>

        <div class="ion-padding post-content">
          <ion-badge color="primary">{{ post.category?.name || 'Без категории' }}</ion-badge>
          <h1 class="post-title">{{ post.title }}</h1>
          
          <div class="author-info" v-if="post.author">
            <ion-avatar>
              <img :src="post.author.avatar" :alt="post.author.firstname">
            </ion-avatar>
            <ion-label>
              <h2>{{ post.author.firstname }} {{ post.author.lastname }}</h2>
              <p>{{ formatDate(post.published_at) }}</p>
            </ion-label>
          </div>
          
          <div class="post-body" v-html="post.content"></div>

        </div>

        <comments-block 
          v-if="post"
          entity-type="blog" 
          :entity-id="post.id"
          title="Обсуждение"
        />
      </div>
      
      <div v-else class="empty-state">
        <ion-icon :icon="newspaperOutline" class="empty-icon"></ion-icon>
        <h3 class="empty-title">Статья не найдена</h3>
        <p class="empty-subtitle">Не удалось загрузить информацию о статье.</p>
        <ion-button fill="outline" @click="router.back()">Назад</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonSkeletonText, IonIcon, IonBadge, IonButton, IonLabel, IonAvatar } from '@ionic/vue'
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue'
import { useContentStore } from '@/stores/content.store';
import { newspaperOutline } from 'ionicons/icons';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import CommentsBlock from '@/components/CommentsBlock.vue';

const route = useRoute();
const router = useRouter();
const contentStore = useContentStore();

const isLoading = ref(true);

const post = computed(() => contentStore.selectedBlogPost);

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  return format(new Date(dateString), 'dd MMMM yyyy')
}

onMounted(async () => {
  const slug = route.params.id as string;
  try {
    isLoading.value = true;
    await contentStore.loadBlogPost(slug);
  } catch (error) {
    console.error('Ошибка загрузки статьи:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.post-image-container {
  position: relative;
  height: 250px;
  background-color: #f0f0f0;
}
.post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.placeholder-icon {
  font-size: 5rem;
  color: var(--ion-color-medium);
}
.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100px;
  background: linear-gradient(to top, var(--ion-background-color, #fff), transparent);
}

.post-content {
  margin-top: -50px;
  position: relative;
  z-index: 1;
}

.post-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-top: 8px;
  margin-bottom: 16px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.author-info ion-avatar {
  width: 48px;
  height: 48px;
}

.author-info h2 {
  font-weight: 600;
  margin: 0;
}
.author-info p {
  font-size: 0.9rem;
  color: var(--ion-color-medium);
  margin: 0;
}

.post-body {
  color: var(--ion-color-medium-shade);
  line-height: 1.8;
}

.post-body ::v-deep(p) {
  margin-bottom: 1em;
}

.post-body ::v-deep(h2) {
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 1.5em;
  margin-bottom: 0.5em;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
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
