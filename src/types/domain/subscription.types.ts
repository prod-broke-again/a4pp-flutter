/**
 * Доменные типы для подписок и продуктов
 * Принцип Single Responsibility: только типы, связанные с подписками
 */

export interface Product {
  id: number
  name: string
  slug: string
  description?: string | null
  price: number
  currency: string
  duration_days: number
  level: number
  features?: any | null
  permissions?: any | null // Массив разрешений доступа к контенту
  is_active: number
  is_trial: number
  trial_days: number
  is_auto_activate: number
  is_one_time: number
  is_transitional: number
  sort_order: number
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export interface Subscription {
  id: number
  user_id: number
  product_id: number
  status: string
  starts_at?: string | null
  expires_at?: string | null
  cancelled_at?: string | null
  amount: number
  currency: string
  payment_method?: string | null
  payment_id?: string | null
  trial_ends_at?: string | null
  auto_renew: number
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  products?: Product
  users?: import('./user.types').User
}

export interface Transaction {
  id: number
  user_id: number
  type: string
  amount: number
  description: string
  status: string
  payment_id?: string | null
  payment_method?: string | null
  related_type?: string | null
  related_id?: number | null
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  users?: import('./user.types').User
}

// Enums для статусов
export enum SubscriptionStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
  PENDING = 'pending'
}

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  REFUND = 'refund'
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum PaymentMethod {
  BALANCE = 'balance',
  ROBOKASSA = 'robokassa',
  CARD = 'card'
}

// Value Objects
export interface Money {
  amount: number
  currency: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  type: 'trial' | 'basic' | 'premium'
  price: Money
  duration_days: number
  features: string[]
  permissions: string[]
  is_popular?: boolean
  is_trial: boolean
  trial_days: number
}

// DTO для API
export interface CreateSubscriptionRequest {
  product_id: number
  payment_method: PaymentMethod
}

export interface TopUpBalanceRequest {
  amount: number
  payment_method: PaymentMethod
  description?: string
}

export interface SubscriptionStats {
  days_remaining: number
  content_accessed: number
  total_content: number
  next_payment_date?: string
}

// Тип для статуса подписки пользователя (из API профиля)
export interface UserSubscriptionStatus {
  isActive: boolean
  level: number
  productName: string
  expiresAt: string
  auto: boolean
  subscription: {
    id: number
    expires_at: string
    status: string
    amount: string
  }
  product: {
    id: number
    name: string
    features: string[]
  }
}

// Тип для полного ответа API профиля
export interface ProfileResponse {
  user: import('./user.types').User
  subscription_status: UserSubscriptionStatus
  products: Product[]
  has_used_free_trial: boolean
  transactions: {
    data: Transaction[]
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
  favorites: {
    data: any[]
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
  notifications: {
    current_page: number
    data: any[]
    first_page_url: string
    from: number
    last_page: number
    last_page_url: string
    links: any[]
    next_page_url: string | null
    path: string
    per_page: number
    prev_page_url: string | null
    to: number
    total: number
  }
  unread_notifications_count: number
  notification_preferences: {
    email: {
      subscriptions: boolean
      social: boolean
      events: boolean
      financial: boolean
    }
    database: {
      subscriptions: boolean
      social: boolean
      events: boolean
      financial: boolean
    }
  }
}
