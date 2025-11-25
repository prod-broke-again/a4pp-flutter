<template>
  <ion-page>
    <ion-content class="register-page" :fullscreen="true">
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
          <h1 class="main-title">Присоединяйтесь</h1>
          <p class="subtitle-text">Создайте аккаунт в АЧПП</p>
        </div>

        <!-- Форма регистрации -->
        <div class="form-section">
          <form @submit="handleRegister" class="register-form">
            <!-- Имя и Фамилия -->
            <div class="row">
              <div class="field-group">
                <label class="field-label">Имя</label>
                <div class="input-container">
                  <div class="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <input
                    v-model="form.firstname"
                    type="text"
                    class="text-input"
                    placeholder="Имя"
                    :disabled="isLoading"
                    required
                  />
                </div>
              </div>

              <div class="field-group">
                <label class="field-label">Фамилия</label>
                <div class="input-container">
                  <div class="input-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <input
                    v-model="form.lastname"
                    type="text"
                    class="text-input"
                    placeholder="Фамилия"
                    :disabled="isLoading"
                    required
                  />
                </div>
              </div>
            </div>

            <!-- Email -->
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

            <!-- Телефон -->
            <div class="field-group">
              <label class="field-label">Телефон (необязательно)</label>
              <div class="input-container">
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <input
                  v-model="form.phone"
                  type="tel"
                  class="text-input"
                  placeholder="+7 (999) 123-45-67"
                  :disabled="isLoading"
                />
              </div>
            </div>

            <!-- Пароль -->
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
                  placeholder="Введите пароль"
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

            <!-- Подтверждение пароля -->
            <div class="field-group">
              <label class="field-label">Подтвердите пароль</label>
              <div class="input-container">
                <div class="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <circle cx="12" cy="16" r="1"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </div>
                <input
                  v-model="form.password_confirmation"
                  :type="showPasswordConfirmation ? 'text' : 'password'"
                  class="text-input"
                  placeholder="Подтвердите пароль"
                  :disabled="isLoading"
                  required
                />
                <button
                  type="button"
                  class="password-toggle-btn"
                  @click="showPasswordConfirmation = !showPasswordConfirmation"
                >
                  <svg v-if="!showPasswordConfirmation" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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

            <!-- Согласие -->
            <div class="agreement-group">
              <label class="agreement-wrapper">
                <input
                  v-model="form.agree"
                  type="checkbox"
                  class="agreement-checkbox"
                  :disabled="isLoading"
                  required
                />
                <span class="agreement-text">
                  Я согласен с
                  <a href="#" class="agreement-link">условиями использования</a>
                  и
                  <a href="#" class="agreement-link">политикой конфиденциальности</a>
                </span>
              </label>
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

            <!-- Кнопка регистрации -->
            <button
              type="submit"
              class="register-button"
              :disabled="isLoading"
            >
              <div v-if="isLoading" class="loading-spinner"></div>
              <span class="button-text">{{ isLoading ? 'Регистрация...' : 'Зарегистрироваться' }}</span>
            </button>

            <!-- Вход -->
            <div class="login-section">
              <p class="login-text">
                Уже есть аккаунт?
                <button
                  type="button"
                  class="login-link"
                  @click="$router.push('/login')"
                >
                  Войти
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
const showPasswordConfirmation = ref(false)
const error = ref<string | null>(null)

const form = reactive({
  firstname: '',
  lastname: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
  agree: false
})

const handleRegister = async (event?: Event) => {
  if (event) {
    event.preventDefault()
  }
  
  try {
    isLoading.value = true
    error.value = null

    await authStore.register({
      firstname: form.firstname,
      lastname: form.lastname,
      email: form.email,
      phone: form.phone,
      password: form.password,
      password_confirmation: form.password_confirmation
    })

    // Перенаправляем на главную страницу
    router.push('/tabs/home')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Ошибка регистрации'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Основной контейнер */
.register-page {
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
  padding: 20px 20px 60px 20px;
  max-width: 400px;
  margin: 0 auto;
  width: 100%;
  min-height: 100vh;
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

.register-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Строка с двумя полями */
.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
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

/* Согласие */
.agreement-group {
  margin: 8px 0;
}

.agreement-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
}

.agreement-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #667eea;
  cursor: pointer;
  margin-top: 2px;
  flex-shrink: 0;
}

.agreement-text {
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  line-height: 1.5;
  font-weight: 500;
}

.agreement-link {
  color: #667eea;
  text-decoration: underline;
  transition: color 0.2s ease;
}

.agreement-link:hover {
  color: #5a67d8;
}

/* Кнопка регистрации */
.register-button {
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

.register-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
}

.register-button:active:not(:disabled) {
  transform: translateY(0);
}

.register-button:disabled {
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

/* Вход */
.login-section {
  text-align: center;
  margin-top: 24px;
}

.login-text {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.login-link {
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

.login-link:hover {
  color: #5a67d8;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 480px) {
  .content-wrapper {
    padding: 16px 16px 80px 16px;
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

  .register-form {
    gap: 16px;
  }

  .row {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .text-input {
    height: 48px;
    font-size: 16px;
  }

  .register-button {
    height: 48px;
    font-size: 15px;
  }
}

@media (max-width: 375px) {
  .content-wrapper {
    padding: 12px 12px 100px 12px;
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

  .register-form {
    gap: 14px;
  }
}

/* Очень маленькие экраны */
@media (max-height: 700px) {
  .content-wrapper {
    margin-top: 10px;
    justify-content: flex-start;
    padding-top: 40px;
    padding-bottom: 60px;
  }

  .header-section {
    margin-top: 10px;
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

/* Дополнительные стили для прокрутки */
@media (max-height: 600px) {
  .content-wrapper {
    justify-content: flex-start;
    padding-top: 20px;
    padding-bottom: 80px;
  }
}

/* Дополнительные отступы для очень маленьких экранов */
@media (max-height: 500px) {
  .content-wrapper {
    padding-bottom: 100px;
  }
}
</style>