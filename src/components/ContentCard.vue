<template>
  <ion-item button :detail="false" @click="handleClick" lines="none" class="content-card">
    <ion-thumbnail slot="start" v-if="image">
      <img :src="image" :alt="title" loading="lazy" />
    </ion-thumbnail>
    <ion-label>
      <h2 class="card-title">{{ title }}</h2>
      <p class="card-description" v-html="description"></p>
      <div class="card-meta" v-if="itemType !== 'course' && itemType !== 'club'">
        <span v-if="author">{{ author }}</span>
        <span v-if="date">{{ formatDate(date) }}</span>
      </div>
    </ion-label>
  </ion-item>
</template>

<script setup lang="ts">
import { IonItem, IonThumbnail, IonLabel } from '@ionic/vue'
import { computed } from 'vue'
import { format } from 'date-fns'

interface Props {
  item: any
  itemType: 'video' | 'course' | 'club' | 'meeting' | 'blog'
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'click'): void
}>()

const title = computed(() => {
    return props.item?.title || props.item?.name || ''
})

const description = computed(() => {
    return props.item?.short_description || props.item?.excerpt || props.item?.description || ''
})

const image = computed(() => {
    return props.item?.image || props.item?.thumbnail || props.item?.image_url || ''
})

const author = computed(() => {
    if(!props.item?.author) return null
    return `${props.item.author.firstname} ${props.item.author.lastname}`
})

const date = computed(() => {
    return props.item?.published_at || props.item?.created_at || props.item?.date
})

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  try {
    return format(new Date(dateString), 'dd.MM.yyyy')
  } catch (e) {
    return ''
  }
}

const handleClick = () => {
  emit('click')
}
</script>

<style scoped>
.content-card {
  --background: var(--ion-color-light-contrast);
  --border-radius: 12px;
  --padding-start: 12px;
  --padding-end: 12px;
  --inner-padding-bottom: 12px;
  --inner-padding-top: 12px;
  margin-bottom: 16px;
  border: 1px solid var(--ion-color-step-150, #e0e0e0);
}

@media (prefers-color-scheme: dark) {
  .content-card {
    --background: var(--ion-color-dark-shade);
    border-color: var(--ion-color-step-250);
  }
}

ion-thumbnail {
  --size: 80px;
  --border-radius: 8px;
}

.card-title {
  font-weight: 600;
  margin-bottom: 4px;
  white-space: normal;
}

.card-description {
  font-size: 0.9em;
  color: var(--ion-color-medium);
  white-space: normal;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  font-size: 0.8em;
  color: var(--ion-color-medium-shade);
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
}
</style>
