<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Сброс пароля</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-md">
          <!-- Логотип -->
          <div class="flex justify-center">
            <div class="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <ion-icon :icon="key" class="text-white text-3xl" />
            </div>
          </div>
          <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
            Сброс пароля
          </h2>
          <p class="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">
            Введите новый пароль
          </p>
        </div>

        <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <ion-card>
            <ion-card-content class="py-8 px-4 sm:px-10">
              <form @submit.prevent="handleResetPassword" class="space-y-6">
                <!-- Пароль -->
                <div>
                  <ion-item>
                    <ion-label position="stacked">Новый пароль</ion-label>
                    <ion-input
                      v-model="form.password"
                      :type="showPassword ? 'text' : 'password'"
                      placeholder="Введите новый пароль"
                      :disabled="isLoading"
                      required
                    />
                    <ion-button
                      slot="end"
                      fill="clear"
                      @click="showPassword = !showPassword"
                    >
                      <ion-icon :icon="showPassword ? eyeOff : eye" />
                    </ion-button>
                  </ion-item>
                  <div v-if="errors.password" class="mt-1 text-sm text-red-600">
                    {{ errors.password }}
                  </div>
                </div>

                <!-- Подтверждение пароля -->
                <div>
                  <ion-item>
                    <ion-label position="stacked">Подтверждение пароля</ion-label>
                    <ion-input
                      v-model="form.password_confirmation"
                      :type="showPasswordConfirmation ? 'text' : 'password'"
                      placeholder="Подтвердите новый пароль"
                      :disabled="isLoading"
                      required
                    />
                    <ion-button
                      slot="end"
                      fill="clear"
                      @click="showPasswordConfirmation = !showPasswordConfirmation"
                    >
                      <ion-icon :icon="showPasswordConfirmation ? eyeOff : eye" />
                    </ion-button>
                  </ion-item>
                  <div v-if="errors.password_confirmation" class="mt-1 text-sm text-red-600">
                    {{ errors.password_confirmation }}
                  </div>
                </div>

                <!-- Ошибка -->
                <div v-if="error" class="rounded-md bg-red-50 p-4">
                  <div class="flex">
                    <ion-icon :icon="alertCircle" class="h-5 w-5 text-red-400" />
                    <div class="ml-3">
                      <h3 class="text-sm font-medium text-red-800">
                        {{ error }}
                      </h3>
                    </div>
                  </div>
                </div>

                <!-- Успех -->
                <div v-if="success" class="rounded-md bg-green-50 p-4">
                  <div class="flex">
                    <ion-icon :icon="checkCircle" class="h-5 w-5 text-green-400" />
                    <div class="ml-3">
                      <h3 class="text-sm font-medium text-green-800">
                        {{ success }}
                      </h3>
                    </div>
                  </div>
                </div>

                <!-- Кнопка сброса -->
                <div>
                  <ion-button
                    expand="block"
                    type="submit"
                    :disabled="isLoading"
                    class="w-full"
                  >
                    <ion-spinner v-if="isLoading" name="crescent" class="mr-2" />
                    {{ isLoading ? 'Сброс...' : 'Сбросить пароль' }}
                  </ion-button>
                </div>

                <!-- Вход -->
                <div class="text-center">
                  <p class="text-sm text-gray-600 dark:text-gray-300">
                    Вспомнили пароль?
                    <ion-button 
                      fill="clear" 
                      size="small"
                      @click="$router.push('/login')"
                    >
                      Войти
                    </ion-button>
                  </p>
                </div>
              </form>
            </ion-card-content>
          </ion-card>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonSpinner
} from '@ionic/vue'
import { 
  key, 
  eye, 
  eyeOff, 
  alertCircle, 
  checkmarkCircle as checkCircle 
} from 'ionicons/icons'
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// Состояние
const isLoading = ref(false)
const showPassword = ref(false)
const showPasswordConfirmation = ref(false)
const error = ref<string | null>(null)
const success = ref<string | null>(null)

const form = reactive({
  password: '',
  password_confirmation: ''
})

const errors = reactive({
  password: '',
  password_confirmation: ''
})

// Методы
const validateForm = () => {
  errors.password = ''
  errors.password_confirmation = ''
  
  if (!form.password) {
    errors.password = 'Пароль обязателен'
    return false
  }
  
  if (form.password.length < 6) {
    errors.password = 'Пароль должен содержать минимум 6 символов'
    return false
  }
  
  if (!form.password_confirmation) {
    errors.password_confirmation = 'Подтверждение пароля обязательно'
    return false
  }
  
  if (form.password !== form.password_confirmation) {
    errors.password_confirmation = 'Пароли не совпадают'
    return false
  }
  
  return true
}

const handleResetPassword = async () => {
  if (!validateForm()) return
  
  try {
    isLoading.value = true
    error.value = null
    success.value = null
    
    const token = route.query.token as string
    if (!token) {
      error.value = 'Неверная ссылка для сброса пароля'
      return
    }
    
    await authStore.resetPassword(token, form.password, form.password_confirmation)
    success.value = 'Пароль успешно изменен'
    
    // Перенаправляем на страницу входа через 2 секунды
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Ошибка сброса пароля'
  } finally {
    isLoading.value = false
  }
}

// Жизненный цикл
onMounted(() => {
  const token = route.query.token
  if (!token) {
    router.push('/forgot-password')
  }
})
</script>
