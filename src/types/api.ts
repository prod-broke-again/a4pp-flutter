/**
 * API типы для обратной совместимости
 * @deprecated Используйте типы из @/types/domain/* для новых проектов
 */

// Реэкспорт новых типов для обратной совместимости
export type {
  // API типы
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
  SortParams,
  SearchParams,
  
  // Пользователи
  User,
  CreateUserRequest,
  UpdateUserRequest,
  ChangePasswordRequest,
  
  // Подписки
  Subscription,
  Product,
  Transaction,
  SubscriptionStatus,
  TransactionType,
  PaymentMethod,
  SubscriptionPlan,
  CreateSubscriptionRequest,
  TopUpBalanceRequest,
  SubscriptionStats,
  
  // Контент
  Video,
  Course,
  Club,
  Meeting,
  Blog,
  ContentStatus,
  MeetingFormat,
  VideoSearchParams,
  CourseSearchParams,
  ClubSearchParams,
  MeetingSearchParams,
  BlogSearchParams,
  
  // Категории
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  
  // Взаимодействия
  Like,
  Comment,
  Favorite,
  LikeType,
  CommentStatus,
  FavorableType,
  CreateLikeRequest,
  CreateCommentRequest,
  CreateFavoriteRequest,
  
  // Уведомления
  Notification,
  NotificationType,
  NotificationChannel,
  CreateNotificationRequest,
  NotificationPreferences,
  
  // Сессии
  Session,
  Cache,
  CacheLock,
  SessionStatus,
  CreateSessionRequest,
  
  // Задачи
  Job,
  JobBatch,
  JobStatus,
  JobQueue,
  CreateJobRequest,
  
  // Утилиты
  Money,
  ContentAccess,
  VideoProgress,
  InteractionStats,
  NotificationData,
  SessionInfo,
  JobProgress
} from './index'

// Дополнительные типы для совместимости с существующим кодом
export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  thumbnail?: string
  author: string
  author_avatar?: string
  views_count: number
  likes_count: number
  is_liked: boolean
  tags: string[]
  created_at: string
  updated_at: string
}

// Типы согласно новой API документации
export interface LoginRequest {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterRequest {
  firstname: string
  lastname: string
  email: string
  password: string
  password_confirmation: string
  phone?: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface ProfileUpdateRequest {
  firstname?: string
  lastname?: string
  phone?: string
  bio?: string
  auto?: boolean
  psy_lance?: boolean
  notification_preferences?: {
    email?: boolean
    push?: boolean
  }
}

export interface PasswordChangeRequest {
  currentPassword: string
  newPassword: string
  newPasswordConfirmation: string
}

export interface PaymentRequest {
  amount: number
  description?: string
}

export interface PaymentResponse {
  payment_url: string
  payment_id: string
}
