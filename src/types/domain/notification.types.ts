/**
 * Доменные типы для уведомлений
 * Принцип Single Responsibility: только типы, связанные с уведомлениями
 */

export interface Notification {
  id: string
  type: string
  notifiable_type: string
  notifiable_id: number
  data: string
  read_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
}

// Enums для типов уведомлений
export enum NotificationType {
  SUBSCRIPTION_EXPIRED = 'subscription_expired',
  SUBSCRIPTION_RENEWED = 'subscription_renewed',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILED = 'payment_failed',
  NEW_MEETING = 'new_meeting',
  MEETING_REMINDER = 'meeting_reminder',
  NEW_COURSE = 'new_course',
  NEW_VIDEO = 'new_video',
  NEW_BLOG = 'new_blog',
  COMMENT_REPLY = 'comment_reply',
  SYSTEM_ANNOUNCEMENT = 'system_announcement'
}

export enum NotificationChannel {
  EMAIL = 'email',
  PUSH = 'push',
  SMS = 'sms',
  IN_APP = 'in_app'
}

// Value Objects
export interface NotificationData {
  title: string
  message: string
  action_url?: string
  action_text?: string
  metadata?: Record<string, any>
}

export interface NotificationPreferences {
  email_notifications: boolean
  push_notifications: boolean
  sms_notifications: boolean
  weekly_digest: boolean
  meeting_reminders: boolean
  payment_notifications: boolean
  content_updates: boolean
}

// DTO для API
export interface CreateNotificationRequest {
  type: NotificationType
  notifiable_id: number
  data: NotificationData
  channels?: NotificationChannel[]
}

export interface MarkAsReadRequest {
  notification_ids: string[]
}

export interface NotificationSearchParams {
  type?: NotificationType
  read?: boolean
  date_from?: string
  date_to?: string
  sort_by?: 'created_at' | 'read_at'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Типы для создания и обновления
export type CreateNotification = Omit<Notification, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateNotification = Partial<Omit<Notification, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: string }
