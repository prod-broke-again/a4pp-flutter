import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/auth.service'
import { ApiUtils } from '@/services/api'
import type { User } from '@/types/api'
import type { UserSubscriptionStatus } from '@/types/domain/subscription.types'

/**
 * Store для управления состоянием аутентификации
 */
export const useAuthStore = defineStore('auth', () => {
  // Состояние
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const profile = ref<any>(null)
  const subscription = ref<UserSubscriptionStatus | null>(null)
  const notifications = ref<any[]>([])
  const unreadNotificationsCount = ref(0)

  // Геттеры
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userBalance = computed(() => user.value?.balance || 0)
  const userSubscription = computed(() => subscription.value)

  /**
   * Инициализация store из localStorage
   */
  const initialize = async () => {
    const storedToken = authService.getToken()
    const storedUser = authService.getStoredUser()

    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = storedUser

      // Загружаем профиль пользователя
      try {
        await loadProfile()
      } catch (error) {
        console.warn('Не удалось загрузить профиль пользователя:', error)
      }
    }
  }

  /**
   * Вход в систему
   */
  const login = async (credentials: { email: string; password: string; remember?: boolean }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await authService.login(credentials)

      token.value = response.token
      user.value = response.user

      // Загружаем полный профиль
      await loadProfile()

      return response
    } catch (err: any) {
      // Ошибки обрабатываются в компоненте, здесь просто пробрасываем
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Регистрация
   */
  const register = async (userData: {
    firstname: string
    lastname: string
    email: string
    password: string
    password_confirmation: string
    phone?: string
  }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await authService.register(userData)

      token.value = response.token
      user.value = response.user

      // Загружаем полный профиль
      await loadProfile()

      return response
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка регистрации'
        if (apiResponse.errors) {
          error.value += '\n' + ApiUtils.formatErrors(apiResponse.errors)
        }
      } else {
        error.value = err.message || 'Ошибка регистрации'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }


  /**
   * Выход из системы
   */
  const logout = async () => {
    try {
      await authService.logout()
    } finally {
      // Очищаем состояние независимо от результата запроса
      token.value = null
      user.value = null
      profile.value = null
      subscription.value = null
      error.value = null
    }
  }

  /**
   * Обновление профиля
   */
  const updateProfile = async (data: {
    name?: string
    phone?: string
    avatar?: File
  }) => {
    try {
      isLoading.value = true
      error.value = null
      
      const updatedUser = await authService.updateProfile(data)
      user.value = updatedUser
      
      return updatedUser
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка обновления профиля'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Смена пароля
   */
  const changePassword = async (data: {
    currentPassword: string
    newPassword: string
    newPasswordConfirmation: string
  }) => {
    try {
      isLoading.value = true
      error.value = null
      
      await authService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        newPasswordConfirmation: data.newPasswordConfirmation
      })
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка смены пароля'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Восстановление пароля
   */
  const forgotPassword = async (email: string) => {
    try {
      isLoading.value = true
      error.value = null
      
      await authService.forgotPassword(email)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка восстановления пароля'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Сброс пароля
   */
  const resetPassword = async (token: string, password: string, passwordConfirmation: string) => {
    try {
      isLoading.value = true
      error.value = null
      
      await authService.resetPassword(token, password, passwordConfirmation)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка сброса пароля'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка полного профиля
   */
  const loadProfile = async () => {
    try {
      const profileData = await authService.getProfile()
      profile.value = profileData
      subscription.value = profileData.subscription_status
      notifications.value = profileData.notifications || []
      unreadNotificationsCount.value = profileData.unread_notifications_count || 0

      // Обновляем пользователя из профиля
      if (profileData.user) {
        user.value = profileData.user
      }
    } catch (err: any) {
      console.error('Ошибка загрузки профиля:', err)
    }
  }

  /**
   * Загрузка аватара
   */
  const uploadAvatar = async (file: File) => {
    try {
      isLoading.value = true
      error.value = null

      const result = await authService.uploadAvatar(file)

      // Обновляем аватар в данных пользователя
      if (user.value) {
        user.value.avatar = result.avatar_url
      }

      return result
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки аватара'
      } else {
        error.value = err.message || 'Ошибка загрузки аватара'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Удаление аватара
   */
  const deleteAvatar = async () => {
    try {
      isLoading.value = true
      error.value = null

      await authService.deleteAvatar()

      // Удаляем аватар из данных пользователя
      if (user.value) {
        user.value.avatar = undefined
      }
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка удаления аватара'
      } else {
        error.value = err.message || 'Ошибка удаления аватара'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Обновление данных пользователя
   */
  const updateUser = (userData: User) => {
    user.value = userData
  }

  /**
   * Очистка ошибки
   */
  const clearError = () => {
    error.value = null
  }

  return {
    // Состояние
    user,
    token,
    isLoading,
    error,
    profile,
    subscription,
    notifications,
    unreadNotificationsCount,

    // Геттеры
    isAuthenticated,
    userBalance,
    userSubscription,

    // Действия
    initialize,
    login,
    register,
    logout,
    loadProfile,
    updateProfile,
    uploadAvatar,
    deleteAvatar,
    changePassword,
    forgotPassword,
    resetPassword,
    updateUser,
    clearError,
  }
})
