<template>
  <ion-page>
    <ion-content class="login-page" :fullscreen="true">
      <!-- Градиентный фон -->
      <div class="background-gradient"></div>
      
      <!-- Декоративные элементы -->
      <div class="decorative-circles">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        <div class="circle circle-3"></div>
      </div>

      <!-- Основной контент -->
      <div class="content-wrapper">
        <!-- Заголовок -->
        <div class="header-section">
          <div class="logo-container">
            <div class="logo-wrapper">
              <img src="/logo.png" alt="АЧПП" class="logo-image" />
            </div>
          </div>
          <h1 class="main-title">Добро пожаловать</h1>
          <p class="subtitle-text">Войдите в свой аккаунт АЧПП</p>
        </div>

        <!-- Форма входа -->
        <div class="form-section">
          <form @submit="handleLogin" class="login-form">
            <!-- Email поле -->
            <div class="field-group">
              <label class="field-label">Email</label>
              <div class="input-container">
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <input
                  v-model="form.email"
                  type="email"
                  class="text-input"
                  placeholder="Введите ваш email"
                  :disabled="isLoading"
                  required
                />
              </div>
            </div>

            <!-- Пароль поле -->
            <div class="field-group">
              <label class="field-label">Пароль</label>
              <div class="input-container">
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <circle cx="12" cy="16" r="1"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="text-input"
                  placeholder="Введите ваш пароль"
                  :disabled="isLoading"
                  required
                />
                <button
                  type="button"
                  class="password-toggle-btn"
                  @click="showPassword = !showPassword"
                >
                  <svg v-if="!showPassword" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Опции -->
            <div class="form-options">
              <label class="remember-me">
                <input
                  v-model="form.remember"
                  type="checkbox"
                  class="remember-checkbox"
                  :disabled="isLoading"
                />
                <span class="remember-text">Запомнить меня</span>
              </label>
              <button
                type="button"
                class="forgot-password-btn"
                @click="$router.push('/forgot-password')"
              >
                Забыли пароль?
              </button>
            </div>

            <!-- Ошибка -->
            <div v-if="error" class="error-container">
              <div class="error-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <p class="error-message">{{ error }}</p>
            </div>

            <!-- Кнопка входа -->
            <button
              type="submit"
              class="login-button"
              :disabled="isLoading"
            >
              <div v-if="isLoading" class="loading-spinner"></div>
              <span class="button-text">{{ isLoading ? 'Вход...' : 'Войти' }}</span>
            </button>

            <!-- Регистрация -->
            <div class="signup-section">
              <p class="signup-text">
                Нет аккаунта?
                <button
                  type="button"
                  class="signup-link"
                  @click="$router.push('/register')"
                >
                  Зарегистрироваться
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { IonPage, IonContent } from '@ionic/vue'

const router = useRouter()
const authStore = useAuthStore()

// Состояние
const isLoading = ref(false)
const showPassword = ref(false)
const error = ref<string | null>(null)

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const handleLogin = async (event?: Event) => {
  if (event) {
    event.preventDefault()
  }
  
  try {
    isLoading.value = true
    error.value = null

    await authStore.login({
      email: form.email,
      password: form.password,
      remember: form.remember
    })

    // Перенаправляем на главную страницу
    router.push('/tabs/home')
  } catch (err: any) {
    console.error('Ошибка входа:', err)
    
    // Обрабатываем различные типы ошибок
    if (err.response?.status === 401) {
      error.value = 'Неверный email или пароль'
    } else if (err.response?.status === 422) {
      // Ошибки валидации
      const apiResponse = err.response?.data
      if (apiResponse?.errors) {
        const errorMessages = Object.values(apiResponse.errors).flat()
        error.value = errorMessages.join(', ')
      } else {
        error.value = apiResponse?.message || 'Ошибка валидации данных'
      }
    } else if (err.response?.status >= 500) {
      error.value = 'Ошибка сервера. Попробуйте позже'
    } else if (err.code === 'NETWORK_ERROR' || err.message?.includes('Network Error')) {
      error.value = 'Ошибка сети. Проверьте подключение к интернету'
    } else {
      error.value = err.response?.data?.message || err.message || 'Ошибка входа в систему'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Основной контейнер */
.login-page {
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background: var(--background);
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Градиентный фон */
.background-gradient {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  z-index: 1;
}

/* Декоративные круги */
.decorative-circles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 2;
  pointer-events: none;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 8s ease-in-out infinite;
}

.circle-1 {
  width: 200px;
  height: 200px;
  top: -100px;
  left: -100px;
  animation-delay: 0s;
}

.circle-2 {
  width: 150px;
  height: 150px;
  top: 20%;
  right: -75px;
  animation-delay: 3s;
}

.circle-3 {
  width: 100px;
  height: 100px;
  bottom: -50px;
  left: 30%;
  animation-delay: 6s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(180deg);
  }
}

/* Основной контент */
.content-wrapper {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  padding: 20px;
  max-width: 400px;
  margin: 0 auto;
  width: 100%;
  height: 97vh;
  justify-content: center;
}

/* Заголовок */
.header-section {
  text-align: center;
  margin-bottom: 30px;
  margin-top: 40px;
}

.logo-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.logo-wrapper {
  width: 110px;
  height: 110px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.main-title {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin: 0 0 8px 0;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.subtitle-text {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  font-weight: 400;
}

/* Форма */
.form-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Поля ввода */
.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
}

.input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  width: 20px;
  height: 20px;
  color: #9ca3af;
  z-index: 1;
}

.text-input {
  width: 100%;
  height: 52px;
  padding: 0 16px 0 48px;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  font-size: 16px;
  background: white;
  transition: all 0.3s ease;
  outline: none;
  color: #374151;
}

.text-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.text-input:disabled {
  background: #f9fafb;
  color: #9ca3af;
  cursor: not-allowed;
}

.password-toggle-btn {
  position: absolute;
  right: 16px;
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  transition: color 0.2s ease;
  z-index: 1;
}

.password-toggle-btn:hover {
  color: #374151;
}

/* Ошибки */
.field-error {
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  font-weight: 500;
}

.error-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 12px;
  margin-bottom: 8px;
}

.error-icon {
  width: 20px;
  height: 20px;
  color: #ef4444;
  flex-shrink: 0;
}

.error-message {
  font-size: 14px;
  color: #dc2626;
  margin: 0;
  font-weight: 500;
}

/* Опции формы */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 8px 0;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.remember-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #667eea;
  cursor: pointer;
}

.remember-text {
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  font-weight: 500;
}

.forgot-password-btn {
  background: none;
  border: none;
  color: #667eea;
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
  transition: color 0.2s ease;
  font-weight: 500;
}

.forgot-password-btn:hover {
  color: #5a67d8;
}

/* Кнопка входа */
.login-button {
  height: 52px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.button-text {
  font-weight: 600;
}

/* Регистрация */
.signup-section {
  text-align: center;
  margin-top: 24px;
}

.signup-text {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.signup-link {
  background: none;
  border: none;
  color: #667eea;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  transition: color 0.2s ease;
  margin-left: 4px;
}

.signup-link:hover {
  color: #5a67d8;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 480px) {
  .content-wrapper {
    padding: 16px;
    margin-top: 20px;
  }

  .header-section {
    margin-bottom: 24px;
    margin-top: 20px;
  }

  .logo-wrapper {
    width: 90px;
    height: 90px;
  }

  .main-title {
    font-size: 24px;
  }

  .subtitle-text {
    font-size: 14px;
  }

  .form-section {
    padding: 20px;
    border-radius: 20px;
  }

  .login-form {
    gap: 16px;
  }

  .text-input {
    height: 48px;
    font-size: 16px;
  }

  .login-button {
    height: 48px;
    font-size: 15px;
  }
}

@media (max-width: 375px) {
  .content-wrapper {
    padding: 12px;
  }

  .form-section {
    padding: 18px;
  }

  .main-title {
    font-size: 22px;
  }

  .subtitle-text {
    font-size: 13px;
  }

  .login-form {
    gap: 14px;
  }
}

/* Очень маленькие экраны */
@media (max-height: 700px) {
  .content-wrapper {
    height: 97vh;
    justify-content: center;
    padding: 20px;
  }

  .header-section {
    margin-bottom: 20px;
  }

  .logo-wrapper {
    width: 80px;
    height: 80px;
  }

  .main-title {
    font-size: 20px;
  }

  .subtitle-text {
    font-size: 13px;
  }
}

/* Пейзажная ориентация */
@media (orientation: landscape) and (max-height: 500px) {
  .content-wrapper {
    flex-direction: row;
    align-items: center;
    gap: 20px;
    max-width: 800px;
    justify-content: center;
  }

  .header-section {
    flex: 1;
    margin: 0;
    text-align: left;
  }

  .form-section {
    flex: 1;
    margin: 0;
  }

  .logo-wrapper {
    width: 70px;
    height: 70px;
  }

  .main-title {
    font-size: 18px;
  }

  .subtitle-text {
    font-size: 12px;
  }
}

</style>
