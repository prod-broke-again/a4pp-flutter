/**
 * Общие типы для API
 * Принцип Single Responsibility: только типы, связанные с API
 */

// Базовые типы ответов API
export interface ApiResponse<T = any> {
  data: T
  message?: string
  status: 'success' | 'error'
  meta?: {
    timestamp: string
    version: string
    request_id?: string
  }
}

export interface PaginatedResponse<T = any> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
  links: {
    first: string | null
    last: string | null
    prev: string | null
    next: string | null
  }
  meta?: {
    timestamp: string
    version: string
    request_id?: string
  }
}

// Типы для пагинации
export interface PaginationParams {
  page?: number
  per_page?: number
}

// Типы для сортировки
export interface SortParams {
  sort_by?: string
  sort_direction?: 'asc' | 'desc'
}

// Типы для поиска
export interface SearchParams extends PaginationParams, SortParams {
  search?: string
  filters?: Record<string, any>
}

// Типы для ошибок API
export interface ApiError {
  message: string
  errors?: Record<string, string[]>
  code?: string | number
  status?: number
  details?: any
}

// Типы для валидации
export interface ValidationError {
  field: string
  message: string
  value?: any
}

// Типы для HTTP методов
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

// Типы для статусов HTTP
export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  UNPROCESSABLE_ENTITY = 422,
  INTERNAL_SERVER_ERROR = 500
}

// Типы для конфигурации API
export interface ApiConfig {
  baseURL: string
  timeout: number
  headers: Record<string, string>
  retries?: number
  retryDelay?: number
}

// Типы для запросов с файлами
export interface FileUpload {
  file: File
  field_name: string
  metadata?: Record<string, any>
}

// Типы для загрузки файлов
export interface UploadResponse {
  url: string
  filename: string
  size: number
  mime_type: string
  metadata?: Record<string, any>
}
