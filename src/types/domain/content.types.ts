/**
 * Доменные типы для контента (видео, курсы, клубы, встречи, блоги)
 * Принцип Single Responsibility: только типы, связанные с контентом
 */

export interface Video {
  id: number
  external_id?: string | null
  title: string
  slug: string
  description?: string | null
  tags?: string | null
  notes?: string | null
  meta_title?: string | null
  meta_description?: string | null
  video_url?: string | null
  thumbnail?: string | null
  duration_minutes: number
  status: string
  video_folder_id?: number | null
  sort_order: number
  is_free: number
  view_count: number
  published_at?: string | null
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  videoFolders?: VideoFolder
}

export interface VideoFolder {
  id: number
  name: string
  slug: string
  description?: string | null
  external_id?: string | null
  image?: string | null
  parent_id?: number | null
  sort_order: number
  is_active: number
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export interface Course {
  id: number
  title: string
  slug: string
  description?: string | null
  short_description?: string | null
  text?: string | null
  max_participants?: number | null
  status: string
  category_id?: number | null
  author_id: number
  published_at?: string | null
  sort_order: number
  meta_title?: string | null
  meta_description?: string | null
  zoom_link?: string | null
  materials_folder_id?: string | null
  materials_folder_url?: string | null
  auto_materials: number
  product_level?: number | null
  is_hidden: number
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  users?: import('./user.types').User
  categories?: import('./category.types').Category
}

export interface Club {
  id: number
  name: string
  slug: string
  description: string
  image?: string | null
  zoom_link?: string | null
  materials_folder_id?: string | null
  materials_folder_url?: string | null
  auto_materials: number
  current_donations: number
  status: string
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export interface Meeting {
  id: number
  name: string
  slug: string
  description?: string | null
  image?: string | null
  date: string
  start_time?: string | null
  end_time?: string | null
  format: string
  platform?: string | null
  join_url?: string | null
  location?: string | null
  notes?: string | null
  max_participants?: number | null
  status: string
  user_id: number
  category_id?: number | null
  last_reminder_sent?: string | null
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  categories?: import('./category.types').Category
  users?: import('./user.types').User
}

export interface Blog {
  id: number
  title: string
  slug: string
  content: string
  excerpt?: string | null
  thumbnail?: string | null
  status: string
  category_id: number
  author_id: number
  published_at?: string | null
  meta_title?: string | null
  meta_description?: string | null
  views_count: number
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  users?: import('./user.types').User
  categories?: import('./category.types').Category
}

// Enums для статусов
export enum ContentStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  HIDDEN = 'hidden'
}

export enum MeetingFormat {
  ONLINE = 'online',
  OFFLINE = 'offline',
  HYBRID = 'hybrid'
}

// Value Objects
export interface ContentAccess {
  level: 'free' | 'basic' | 'premium'
  is_accessible: boolean
  reason?: string
}

export interface VideoProgress {
  progress_seconds: number
  completed: boolean
  last_watched_at?: string
}

// DTO для API
export interface VideoSearchParams {
  search?: string
  category?: string
  tags?: string[]
  is_free?: boolean
  sort_by?: 'title' | 'created_at' | 'view_count' | 'duration_minutes'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

export interface CourseSearchParams {
  search?: string
  category?: string
  author?: string
  level?: number
  sort_by?: 'title' | 'created_at' | 'sort_order'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

export interface ClubSearchParams {
  search?: string
  status?: string
  sort_by?: 'name' | 'created_at' | 'current_donations'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

export interface MeetingSearchParams {
  search?: string
  format?: MeetingFormat
  date_from?: string
  date_to?: string
  category?: string
  sort_by?: 'date' | 'name' | 'created_at'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

export interface BlogSearchParams {
  search?: string
  category?: string
  author?: string
  tags?: string[]
  sort_by?: 'title' | 'created_at' | 'views_count'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Типы для создания и обновления
export type CreateVideo = Omit<Video, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateVideo = Partial<Omit<Video, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateCourse = Omit<Course, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateCourse = Partial<Omit<Course, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateClub = Omit<Club, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateClub = Partial<Omit<Club, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateMeeting = Omit<Meeting, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateMeeting = Partial<Omit<Meeting, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateBlog = Omit<Blog, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateBlog = Partial<Omit<Blog, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }
