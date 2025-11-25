import { apiClient, ApiUtils, type ApiResponse, type ApiPaginatedResponse, type ApiPagination } from './api'

// Типы согласно новой API документации
export interface Transaction {
  id: number
  type: 'credit' | 'debit'
  amount: number
  currency: string
  description: string
  status: string
  related_type?: string
  related_id?: number
  related_name?: string
  related_slug?: string
  created_at: string
  updated_at: string
}

export interface PaymentMethod {
  id: number
  name: string
  type: string
  is_active: boolean
  min_amount: number
  max_amount: number
}

export interface BalanceInfo {
  balance: number
  formatted_balance: string
  currency: string
}

export interface PaymentResponse {
  payment_url: string
  amount: number
  formatted_amount: string
}

/**
 * Сервис для работы с балансом согласно новой API документации
 */
export class BalanceService {
  /**
   * Получение текущего баланса пользователя
   */
  async getCurrentBalance(): Promise<BalanceInfo> {
    const response = await apiClient.get<ApiResponse<BalanceInfo>>('/balance/current')
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение истории транзакций
   */
  async getTransactions(params?: {
    page?: number
    per_page?: number
    type?: 'credit' | 'debit'
    date_from?: string
    date_to?: string
  }): Promise<{ data: Transaction[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Transaction>>('/balance/transactions', { params })
    return ApiUtils.handlePaginatedResponse<Transaction>(response, 'transactions')
  }

  /**
   * Пополнение баланса
   */
  async topUpBalance(data: {
    amount: number
    success_url: string
    fail_url: string
  }): Promise<PaymentResponse> {
    const response = await apiClient.post<ApiResponse<PaymentResponse>>('/balance/topup', data)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение доступных способов оплаты
   */
  async getPaymentMethods(): Promise<PaymentMethod[]> {
    const response = await apiClient.get<ApiResponse<PaymentMethod[]>>('/balance/payment-methods')
    return ApiUtils.handleResponse(response)
  }
}

// Экспортируем единственный экземпляр сервиса
export const balanceService = new BalanceService()
export default balanceService
