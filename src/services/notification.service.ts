import { apiClient, ApiUtils, type ApiResponse, type ApiPaginatedResponse, type ApiPagination } from './api'

// Типы согласно новой API документации
export interface Notification {
  id: number
  type: string
  title: string
  message: string
  data?: any
  read_at?: string
  created_at: string
  updated_at: string
}

export interface NotificationPreferences {
  email: boolean
  push: boolean
}

/**
 * Сервис для работы с уведомлениями согласно новой API документации
 */
export class NotificationService {
  /**
   * Получение уведомлений пользователя
   */
  async getNotifications(params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: Notification[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Notification>>('/notifications', { params })
    return ApiUtils.handlePaginatedResponse<Notification>(response, 'notifications')
  }

  /**
   * Отметить уведомление как прочитанное
   */
  async markAsRead(notificationId: number): Promise<void> {
    const response = await apiClient.put<ApiResponse>(`/notifications/${notificationId}/read`)
    ApiUtils.handleResponse(response)
  }

  /**
   * Отметить все уведомления как прочитанные
   */
  async markAllAsRead(): Promise<void> {
    const response = await apiClient.put<ApiResponse>('/notifications/read-all')
    ApiUtils.handleResponse(response)
  }

  /**
   * Получение количества непрочитанных уведомлений
   */
  async getUnreadCount(): Promise<{ count: number }> {
    const response = await apiClient.get<ApiResponse<{ count: number }>>('/notifications/unread-count')
    return ApiUtils.handleResponse(response)
  }

  /**
   * Обновление настроек уведомлений
   */
  async updatePreferences(preferences: NotificationPreferences): Promise<void> {
    const response = await apiClient.put<ApiResponse>('/notifications/preferences', preferences)
    ApiUtils.handleResponse(response)
  }

  /**
   * Получение настроек уведомлений
   */
  async getPreferences(): Promise<NotificationPreferences> {
    const response = await apiClient.get<ApiResponse<NotificationPreferences>>('/notifications/preferences')
    return ApiUtils.handleResponse(response)
  }
}

// Экспортируем единственный экземпляр сервиса
export const notificationService = new NotificationService()
export default notificationService
