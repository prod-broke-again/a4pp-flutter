import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'

// Типы для API ответов согласно документации
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string[]>
}

export interface ApiPagination {
  current_page: number
  last_page: number
  per_page: number
  total: number
  from?: number
  to?: number
}

export interface ApiPaginatedResponse<T = any> {
  success: boolean
  message: string
  data: {
    [key: string]: T[] | ApiPagination
  }
}

// Утилиты для обработки API ответов
export class ApiUtils {
  /**
   * Проверяет успешность ответа и возвращает данные
   */
  static handleResponse<T>(response: ApiResponse<T>): T {
    if (!response.success) {
      throw new Error(response.message || 'API Error')
    }
    return response.data as T
  }

  /**
   * Проверяет успешность пагинированного ответа и возвращает данные
   */
  static handlePaginatedResponse<T>(response: ApiPaginatedResponse<T>, key: string): { data: T[], pagination: ApiPagination } {
    if (!response.success) {
      throw new Error(response.message || 'API Error')
    }

    const dataKey = Object.keys(response.data).find(k => Array.isArray(response.data[k])) || key
    const paginationKey = Object.keys(response.data).find(k => typeof response.data[k] === 'object' && response.data[k] !== null && 'current_page' in response.data[k]) || 'pagination'

    return {
      data: response.data[dataKey] as T[],
      pagination: response.data[paginationKey] as ApiPagination
    }
  }

  /**
   * Получает ошибки из ответа API
   */
  static getErrors(response: ApiResponse): Record<string, string[]> {
    return response.errors || {}
  }

  /**
   * Преобразует ошибки в строку для отображения
   */
  static formatErrors(errors: Record<string, string[]>): string {
    return Object.values(errors).flat().join('\n')
  }
}

/**
 * HTTP клиент для работы с API АЧПП
 * Настроен с базовыми параметрами и интерцепторами
 */
class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'https://appp-psy.ru/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  /**
   * Настройка интерцепторов для автоматической обработки запросов и ответов
   */
  private setupInterceptors(): void {
    // Интерцептор запросов - добавляем токен авторизации
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Интерцептор ответов - обрабатываем ошибки авторизации
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Проверяем, не находимся ли мы на странице входа
          const isOnLoginPage = window.location.pathname === '/login' || 
                               window.location.pathname.includes('/login')
          
          // Если не на странице входа, то токен истек - перенаправляем
          if (!isOnLoginPage) {
            localStorage.removeItem('auth_token')
            localStorage.removeItem('user_data')
            window.location.href = '/login'
          }
          // Если на странице входа, просто пробрасываем ошибку дальше
        }
        return Promise.reject(error)
      }
    )
  }

  /**
   * GET запрос
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config)
    return response.data
  }

  /**
   * POST запрос
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, data, config)
    return response.data
  }

  /**
   * PUT запрос
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config)
    return response.data
  }

  /**
   * PATCH запрос
   */
  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.patch<T>(url, data, config)
    return response.data
  }

  /**
   * DELETE запрос
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config)
    return response.data
  }

  /**
   * Загрузка файла
   */
  async upload<T = any>(url: string, formData: FormData, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...config?.headers,
      },
    })
    return response.data
  }
}

// Экспортируем единственный экземпляр клиента
export const apiClient = new ApiClient()
export default apiClient
