<template>
  <div class="comments-section">
    <h2 class="section-title">{{ title }} ({{ comments.length }})</h2>
    
    <div class="comment-input-area">
      <ion-textarea
        v-model="newComment"
        placeholder="Оставить комментарий..."
        :auto-grow="true"
        :rows="1"
      ></ion-textarea>
      <ion-button @click="submitComment" :disabled="!newComment.trim()">
        <ion-icon slot="icon-only" :icon="send"></ion-icon>
      </ion-button>
    </div>

    <ion-list v-if="comments.length > 0">
      <div v-for="comment in comments" :key="comment.id" class="comment-item">
        <ion-avatar slot="start">
          <img :src="comment.user.avatar" :alt="comment.user.firstname">
        </ion-avatar>
        <div class="comment-content">
          <div class="comment-header">
            <span class="author-name">{{ comment.user.firstname }} {{ comment.user.lastname }}</span>
            <span class="comment-date">{{ formatDate(comment.created_at) }}</span>
          </div>
          <p class="comment-text">{{ comment.content }}</p>
          <div class="comment-actions">
            <ion-button fill="clear" size="small">Ответить</ion-button>
            <ion-button fill="clear" size="small">
              <ion-icon slot="start" :icon="heartOutline"></ion-icon>
              {{ comment.likes_count }}
            </ion-button>
          </div>
        </div>
      </div>
    </ion-list>
    <div v-else class="empty-comments">
      <p>Комментариев пока нет. Будьте первым!</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { IonList, IonTextarea, IonButton, IonIcon, IonAvatar } from '@ionic/vue'
import { send, heartOutline } from 'ionicons/icons'
import { formatDistanceToNow } from 'date-fns'
import { ru } from 'date-fns/locale'
import { contentService } from '@/services/content.service' // Предполагаем, что сервис будет расширен

interface Comment {
  id: number;
  content: string;
  user: {
    id: number;
    firstname: string;
    lastname: string;
    avatar: string;
  };
  created_at: string;
  likes_count: number;
  replies: Comment[];
}

interface Props {
  entityType: 'news' | 'blog' | 'meeting';
  entityId: number | string;
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Комментарии'
})

const comments = ref<Comment[]>([])
const newComment = ref('')
const isLoading = ref(false)

const loadComments = async () => {
  try {
    isLoading.value = true;
    if (props.entityType === 'meeting') {
      const response = await contentService.getMeetingComments(props.entityId as string)
      comments.value = response.data
    } else if (props.entityType === 'blog') {
      const response = await contentService.getBlogComments(props.entityId as string)
      comments.value = response.data
    }
    // Новости пока не поддерживают комментарии согласно API документации
  } catch (error) {
    console.error(`Ошибка загрузки комментариев для ${props.entityType}:`, error)
  } finally {
    isLoading.value = false
  }
}

const submitComment = async () => {
  if (!newComment.value.trim()) return;
  try {
    if (props.entityType === 'meeting') {
      const newCommentData = await contentService.addMeetingComment(props.entityId as string, newComment.value.trim())
      comments.value.unshift(newCommentData);
      newComment.value = '';
    } else if (props.entityType === 'blog') {
      const newCommentData = await contentService.addBlogComment(props.entityId as string, newComment.value.trim())
      comments.value.unshift(newCommentData);
      newComment.value = '';
    }
  } catch (error) {
     console.error(`Ошибка отправки комментария для ${props.entityType}:`, error)
  }
}

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  return formatDistanceToNow(new Date(dateString), { addSuffix: true, locale: ru })
}

onMounted(() => {
  loadComments()
})
</script>

<style scoped>
.comments-section {
  padding: 16px;
  border-top: 1px solid var(--ion-color-step-150);
}
.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 16px;
}
.comment-input-area {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}
ion-textarea {
  --background: var(--ion-color-light);
  --padding-start: 12px;
  --padding-end: 12px;
  border-radius: 8px;
}
.comment-item {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}
.comment-content {
  flex: 1;
  background: var(--ion-color-light);
  border-radius: 8px;
  padding: 12px;
}
.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.author-name {
  font-weight: 600;
}
.comment-date {
  font-size: 0.8rem;
  color: var(--ion-color-medium);
}
.comment-text {
  margin: 0;
  line-height: 1.5;
}
.comment-actions {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}
.comment-actions ion-button {
  --padding-start: 4px;
  --padding-end: 4px;
  font-size: 0.8rem;
}
.empty-comments {
  text-align: center;
  color: var(--ion-color-medium);
}
@media (prefers-color-scheme: dark) {
  ion-textarea, .comment-content {
    --background: var(--ion-color-dark-shade);
  }
  .comments-section {
     border-top-color: var(--ion-color-step-250);
  }
}
</style>
