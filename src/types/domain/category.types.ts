/**
 * Доменные типы для категорий
 * Принцип Single Responsibility: только типы, связанные с категориями
 */

export interface Category {
  id: number
  name: string
  slug: string
  description?: string | null
  parent_id?: number | null
  sort_order: number
  is_active: number
  created_at?: string | null
  updated_at?: string | null
  deleted_at?: string | null
  categories?: Category // Родительская категория
}

// Value Objects
export interface CategoryTree {
  id: number
  name: string
  slug: string
  description?: string
  children: CategoryTree[]
  level: number
}

// DTO для API
export interface CreateCategoryRequest {
  name: string
  description?: string
  parent_id?: number
  sort_order?: number
}

export interface UpdateCategoryRequest {
  name?: string
  description?: string
  parent_id?: number
  sort_order?: number
  is_active?: boolean
}

// Типы для создания и обновления
export type CreateCategory = Omit<Category, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateCategory = Partial<Omit<Category, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }
