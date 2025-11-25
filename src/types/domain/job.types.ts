/**
 * Доменные типы для очередей и задач
 * Принцип Single Responsibility: только типы, связанные с задачами
 */

export interface Job {
  id: number
  queue: string
  payload: string
  attempts: number
  reserved_at?: number | null
  available_at: number
  created_at: number
  updated_at?: string
  deleted_at?: string | null
}

export interface JobBatch {
  id: string
  name: string
  total_jobs: number
  pending_jobs: number
  failed_jobs: number
  failed_job_ids: string
  options?: string | null
  cancelled_at?: number | null
  created_at: number
  finished_at?: number | null
  updated_at?: string
  deleted_at?: string | null
}

// Enums для типов задач
export enum JobStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export enum JobQueue {
  DEFAULT = 'default',
  HIGH = 'high',
  LOW = 'low',
  EMAIL = 'email',
  NOTIFICATION = 'notification',
  VIDEO_PROCESSING = 'video_processing'
}

// Value Objects
export interface JobProgress {
  total: number
  completed: number
  failed: number
  percentage: number
}

// DTO для API
export interface CreateJobRequest {
  queue: JobQueue
  payload: Record<string, any>
  delay?: number
  attempts?: number
}

export interface JobSearchParams {
  queue?: JobQueue
  status?: JobStatus
  date_from?: string
  date_to?: string
  sort_by?: 'created_at' | 'available_at' | 'reserved_at'
  sort_direction?: 'asc' | 'desc'
  page?: number
  per_page?: number
}

// Типы для создания и обновления
export type CreateJob = Omit<Job, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateJob = Partial<Omit<Job, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: number }

export type CreateJobBatch = Omit<JobBatch, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>
export type UpdateJobBatch = Partial<Omit<JobBatch, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>> & { id: string }
