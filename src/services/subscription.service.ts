import { apiClient, ApiUtils, type ApiResponse, type ApiPaginatedResponse, type ApiPagination } from './api'

// Типы согласно новой API документации
export interface SubscriptionProduct {
  id: number
  name: string
  description: string
  price: number
  formatted_price: string
  level: number
  features: string[]
  can_subscribe: boolean
  can_afford: boolean
}

export interface Subscription {
  id: number
  status: string
  amount: number
  currency: string
  starts_at: string
  expires_at: string
  trial_ends_at?: string
  product: {
    id: number
    name: string
    slug: string
    level: number
    features: string[]
  }
  created_at: string
  updated_at: string
}

export interface SubscriptionPricing {
  duration_months: number
  price: number
  formatted_price: string
  discount_percent?: number
}

/**
 * Сервис для работы с подписками согласно новой API документации
 */
export class SubscriptionService {
  /**
   * Получение доступных продуктов для подписки
   */
  async getProducts(): Promise<SubscriptionProduct[]> {
    const response = await apiClient.get<ApiResponse<{ products: SubscriptionProduct[] }>>('/subscriptions/products')
    return (ApiUtils.handleResponse(response) as any).products
  }

  /**
   * Получение цен для разных сроков подписки
   */
  async getPricing(productId: number): Promise<SubscriptionPricing[]> {
    const response = await apiClient.get<ApiResponse<SubscriptionPricing[]>>(`/subscriptions/pricing/${productId}`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение подписок пользователя
   */
  async getSubscriptions(params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: Subscription[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Subscription>>('/subscriptions', { params })
    return ApiUtils.handlePaginatedResponse<Subscription>(response, 'subscriptions')
  }

  /**
   * Получение текущей активной подписки
   */
  async getCurrentSubscription(): Promise<Subscription | null> {
    const response = await apiClient.get<ApiResponse<{ subscription: Subscription | null }>>('/subscriptions/current')
    return (ApiUtils.handleResponse(response) as any).subscription
  }

  /**
   * Покупка подписки
   */
  async purchaseSubscription(data: {
    product_id: number
    duration_months: number
  }): Promise<{
    subscription: Subscription
    payment_url?: string
  }> {
    const response = await apiClient.post<ApiResponse<{
      subscription: Subscription
      payment_url?: string
    }>>('/subscriptions/purchase', data)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Активация пробной подписки
   */
  async activateTrial(): Promise<{
    subscription: Subscription
  }> {
    const response = await apiClient.post<ApiResponse<{
      subscription: Subscription
    }>>('/subscriptions/activate-trial')
    return ApiUtils.handleResponse(response)
  }
}

// Экспортируем единственный экземпляр сервиса
export const subscriptionService = new SubscriptionService()
export default subscriptionService
