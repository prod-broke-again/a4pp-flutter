<template>
  <ion-toolbar>
    <ion-segment 
      :value="modelValue" 
      @ionChange="handleChange" 
      scrollable
    >
      <ion-segment-button 
        v-for="filter in filters" 
        :key="filter.value" 
        :value="filter.value"
      >
        <ion-label>{{ filter.label }}</ion-label>
      </ion-segment-button>
    </ion-segment>
  </ion-toolbar>
</template>

<script setup lang="ts">
import { 
  IonToolbar, 
  IonSegment, 
  IonSegmentButton, 
  IonLabel 
} from '@ionic/vue'

interface FilterOption {
  value: string | number
  label: string
}

interface Props {
  filters: FilterOption[]
  modelValue: string | number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const handleChange = (event: CustomEvent) => {
  emit('update:modelValue', event.detail.value)
}
</script>

<style scoped>
ion-segment {
  --background: var(--ion-toolbar-background, var(--ion-background-color, #fff));
}
ion-segment-button {
  --color: var(--ion-color-medium);
  --color-checked: var(--ion-color-primary);
  --indicator-color: var(--ion-color-primary);
  text-transform: none;
  font-weight: 500;
}
</style>
