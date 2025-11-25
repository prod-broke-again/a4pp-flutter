/**
 * Доменные типы для сессий и кеша
 * Принцип Single Responsibility: только типы, связанные с сессиями и кешем
 */

export interface Session {
  id: string
  user_id?: number | null
  ip_address?: string | null
  user_agent?: string | null
  payload: string
  last_activity: number
  created_at?: string
  updated_at?: string
  deleted_at?: string | null
}

export interface Cache {
  key: string
  value: string
  expiration: number
  created_at?: string
  updated_at?: string
  deleted_at?: string | null
}

export interface CacheLock {
  key: string
  owner: string
  expiration: number
  created_at?: string
  updated_at?: string
  deleted_at?: string | null
}

// Enums для типов сессий
export enum SessionStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  REVOKED = 'revoked'
}

// Value Objects
export interface SessionInfo {
  id: string
  user_id?: number
  ip_address?: string
  user_agent?: string
  last_activity: Date
  is_active: boolean
}

// DTO для API
export interface CreateSessionRequest {
  user_id?: number
  ip_address?: string
  user_agent?: string
  remember?: boolean
}

export interface SessionSearchParams {
  user_id?: number
  status?: SessionStatus
  date_from?: string
  date_to?: string
  sort_by?: 'created_at' | 'last_activity'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Типы для создания и обновления
export type CreateSession = Omit<Session, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateSession = Partial<Omit<Session, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: string }

export type CreateCache = Omit<Cache, 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateCache = Partial<Omit<Cache, 'created_at' | 'updated_at' | 'deleted_at'>> & { key: string }

export type CreateCacheLock = Omit<CacheLock, 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateCacheLock = Partial<Omit<CacheLock, 'created_at' | 'updated_at' | 'deleted_at'>> & { key: string }
