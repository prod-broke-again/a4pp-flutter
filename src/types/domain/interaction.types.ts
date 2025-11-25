/**
 * Доменные типы для взаимодействий (лайки, комментарии, избранное)
 * Принцип Single Responsibility: только типы, связанные с взаимодействиями
 */

export interface Like {
  id: number
  user_id: number
  likeable_type: string
  likeable_id: number
  type: string
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  users?: import('./user.types').User
}

export interface Comment {
  id: number
  user_id: number
  commentable_type: string
  commentable_id: number
  content: string
  parent_id?: number | null
  status: string
  deleted_at?: string | null
  created_at?: string | null
  updated_at?: string | null
  comments?: Comment // Родительский комментарий
  users?: import('./user.types').User
}

export interface Favorite {
  id: number
  user_id: number
  favorable_type: string
  favorable_id: number
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  users?: import('./user.types').User
}

// Enums для типов взаимодействий
export enum LikeType {
  LIKE = 'like',
  DISLIKE = 'dislike'
}

export enum CommentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  SPAM = 'spam'
}

export enum FavorableType {
  VIDEO = 'video',
  COURSE = 'course',
  CLUB = 'club',
  MEETING = 'meeting',
  BLOG = 'blog'
}

// Value Objects
export interface InteractionStats {
  likes_count: number
  dislikes_count: number
  comments_count: number
  favorites_count: number
}

// DTO для API
export interface CreateLikeRequest {
  likeable_type: FavorableType
  likeable_id: number
  type: LikeType
}

export interface CreateCommentRequest {
  commentable_type: FavorableType
  commentable_id: number
  content: string
  parent_id?: number
}

export interface CreateFavoriteRequest {
  favorable_type: FavorableType
  favorable_id: number
}

export interface CommentSearchParams {
  commentable_type?: FavorableType
  commentable_id?: number
  parent_id?: number | null
  status?: CommentStatus
  sort_by?: 'created_at' | 'updated_at'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Типы для создания и обновления
export type CreateLike = Omit<Like, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateLike = Partial<Omit<Like, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateComment = Omit<Comment, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateComment = Partial<Omit<Comment, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateFavorite = Omit<Favorite, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateFavorite = Partial<Omit<Favorite, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }
