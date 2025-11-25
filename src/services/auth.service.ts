import { apiClient, ApiUtils, type ApiResponse } from './api'
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
  ProfileUpdateRequest,
  PasswordChangeRequest
} from '@/types/api'

// Типы согласно API документации
interface UserResponse {
  user: User
  token: string
}

interface ProfileResponse {
  user: User
  subscription_status: any
  products: any[]
  has_used_free_trial: boolean
  transactions: any
  favorites: any
  notifications: any[]
  unread_notifications_count: number
  notification_preferences: any
}

/**
 * Сервис для работы с аутентификацией
 * Обеспечивает регистрацию, вход, выход и управление профилем
 */
export class AuthService {
  /**
   * Вход в систему
   */
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<UserResponse>>('/auth/login', credentials)
    const data = ApiUtils.handleResponse<UserResponse>(response)

    // Сохраняем токен и данные пользователя
    localStorage.setItem('auth_token', data.token)
    localStorage.setItem('user_data', JSON.stringify(data.user))

    return {
      user: data.user,
      token: data.token
    }
  }

  /**
   * Регистрация нового пользователя
   */
  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<ApiResponse<UserResponse>>('/auth/register', userData)
    const data = ApiUtils.handleResponse<UserResponse>(response)

    // Сохраняем токен и данные пользователя
    localStorage.setItem('auth_token', data.token)
    localStorage.setItem('user_data', JSON.stringify(data.user))

    return {
      user: data.user,
      token: data.token
    }
  }

  /**
   * Выход из системы
   */
  async logout(): Promise<void> {
    try {
      const response = await apiClient.post<ApiResponse>('/auth/logout')
      ApiUtils.handleResponse(response)
    } catch (error) {
      console.error('Ошибка при выходе:', error)
    } finally {
      // Очищаем локальные данные
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
    }
  }

  /**
   * Получение текущего пользователя
   */
  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>('/auth/me')
    return ApiUtils.handleResponse<User>(response)
  }

  /**
   * Обновление профиля
   */
  async updateProfile(data: ProfileUpdateRequest): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>('/profile', data)
    const user = ApiUtils.handleResponse<User>(response)

    // Обновляем данные пользователя в localStorage
    localStorage.setItem('user_data', JSON.stringify(user))

    return user
  }

  /**
   * Получение полного профиля с дополнительными данными
   */
  async getProfile(): Promise<ProfileResponse> {
    const response = await apiClient.get<ApiResponse<ProfileResponse>>('/profile')
    return ApiUtils.handleResponse<ProfileResponse>(response)
  }

  /**
   * Загрузка аватара
   */
  async uploadAvatar(file: File): Promise<{ avatar_url: string }> {
    const formData = new FormData()
    formData.append('avatar', file)

    const response = await apiClient.post<ApiResponse<{ avatar_url: string }>>('/profile/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return ApiUtils.handleResponse<{ avatar_url: string }>(response)
  }

  /**
   * Удаление аватара
   */
  async deleteAvatar(): Promise<void> {
    const response = await apiClient.delete<ApiResponse>('/profile/avatar')
    ApiUtils.handleResponse(response)
  }

  /**
   * Смена пароля
   */
  async changePassword(data: PasswordChangeRequest): Promise<void> {
    const response = await apiClient.post<ApiResponse>('/profile/change-password', {
      current_password: data.currentPassword,
      password: data.newPassword,
      password_confirmation: data.newPasswordConfirmation
    })
    ApiUtils.handleResponse(response)
  }

  /**
   * Восстановление пароля
   */
  async forgotPassword(email: string): Promise<void> {
    const response = await apiClient.post<ApiResponse>('/auth/forgot-password', { email })
    ApiUtils.handleResponse(response)
  }

  /**
   * Обновление токена
   */
  async refreshToken(): Promise<{ token: string }> {
    const response = await apiClient.post<ApiResponse<{ token: string }>>('/auth/refresh')
    const data = ApiUtils.handleResponse<{ token: string }>(response)
    
    // Обновляем токен в localStorage
    localStorage.setItem('auth_token', data.token)
    
    return data
  }

  /**
   * Проверка, авторизован ли пользователь
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token')
  }

  /**
   * Получение данных пользователя из localStorage
   */
  getStoredUser(): User | null {
    const userData = localStorage.getItem('user_data')
    return userData ? JSON.parse(userData) : null
  }

  /**
   * Получение токена из localStorage
   */
  getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  /**
   * Получение транзакций пользователя
   */
  async getTransactions(params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: any }> {
    const response = await apiClient.get<ApiResponse<{ data: any[], pagination: any }>>('/profile/transactions', { params })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение избранного пользователя
   */
  async getFavorites(params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: any }> {
    const response = await apiClient.get<ApiResponse<{ data: any[], pagination: any }>>('/profile/favorites', { params })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение подписок пользователя
   */
  async getSubscriptions(params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: any }> {
    const response = await apiClient.get<ApiResponse<{ data: any[], pagination: any }>>('/profile/subscriptions', { params })
    return ApiUtils.handleResponse(response)
  }
}

// Экспортируем единственный экземпляр сервиса
export const authService = new AuthService()
export default authService
