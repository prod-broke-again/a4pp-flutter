/**
 * Доменные типы для пользователей
 * Принцип Single Responsibility: только типы, связанные с пользователями
 */

export interface User {
  id: number
  firstname: string
  lastname: string
  email: string
  phone?: string
  bio?: string
  avatar?: string
  balance: number
  formatted_balance: string
  email_verified_at?: string | null
  auto: boolean
  psy_lance: boolean
  notification_preferences?: any | null
  last_notification_read_at?: string | null
  role?: {
    name: string
    color: string
  }
  created_at: string
  updated_at: string
}

export interface SocialAccount {
  id: number
  user_id: number
  provider: string
  provider_id: string
  provider_name?: string | null
  provider_email?: string | null
  provider_avatar?: string | null
  access_token?: string | null
  refresh_token?: string | null
  token_expires_at?: string | null
  provider_data?: any | null
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  users?: User
}

// Value Objects для пользователей
export interface UserProfile {
  firstname: string
  lastname: string
  phone?: string
  bio?: string
  avatar?: string
}

export interface UserNotificationPreferences {
  email_notifications: boolean
  push_notifications: boolean
  sms_notifications: boolean
  weekly_digest: boolean
}

// DTO для API
export interface CreateUserRequest {
  firstname: string
  lastname: string
  email: string
  password: string
  password_confirmation: string
  phone?: string
}

export interface UpdateUserRequest {
  firstname?: string
  lastname?: string
  phone?: string
  bio?: string
  avatar?: File
  notification_preferences?: UserNotificationPreferences
}

export interface ChangePasswordRequest {
  current_password: string
  password: string
  password_confirmation: string
}

// Типы для создания и обновления (без системных полей)
export type CreateUser = Omit<User, 'id' | 'created_at' | 'updated_at' | 'deleted_at' | 'remember_token'>
export type UpdateUser = Partial<Omit<User, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }
