/**
 * Главный индексный файл для всех типов
 * Принцип Single Responsibility: только экспорт типов
 */

// Доменные типы
export * from './domain/user.types'
export * from './domain/subscription.types'
export * from './domain/content.types'
export * from './domain/category.types'
export * from './domain/interaction.types'
export * from './domain/notification.types'
export * from './domain/session.types'
export * from './domain/job.types'

// Общие типы
export * from './common/api.types'
export * from './common/utility.types'

// Реэкспорт для обратной совместимости
export type {
  // Основные модели
  Blogs,
  Categories,
  Clubs,
  Comments,
  Courses,
  Favorites,
  Likes,
  Meetings,
  News,
  Notifications,
  Products,
  Sessions,
  SocialAccounts,
  Subscriptions,
  Transactions,
  Users,
  Videos,
  VideoFolders,
  
  // Pivot таблицы
  ClubMeetings,
  ClubParticipants,
  CourseContents,
  MeetingParticipants,
  UserCourses,
  UserVideoProgress,
  
  // Утилитарные типы
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
  SortParams,
  SearchParams
} from './database'
