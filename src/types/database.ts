/**
 * Автоматически сгенерированные TypeScript типы
 * Создано: 2025-09-10T10:23:33.075Z
 * 
 * ВНИМАНИЕ: Этот файл генерируется автоматически!
 * Не редактируйте его вручную - изменения будут потеряны.
 * 
 * Для обновления типов запустите: npm run generate-types
 */

// ===========================================
// Основные модели
// ===========================================

export interface Blogs {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt?: string | null;
    thumbnail?: string | null;
    status: string;
    category_id: number;
    author_id: number;
    published_at?: string | null;
    meta_title?: string | null;
    meta_description?: string | null;
    views_count: number;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    users?: Users;
    categories?: Categories;
}

export interface Cache {
    key: string;
    value: string;
    expiration: number;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface CacheLocks {
    key: string;
    owner: string;
    expiration: number;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Categories {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    parent_id?: number | null;
    sort_order: number;
    is_active: number;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    categories?: Categories;
}

export interface Clubs {
    id: number;
    name: string;
    slug: string;
    description: string;
    image?: string | null;
    zoom_link?: string | null;
    materials_folder_id?: string | null; // ID папки материалов на Яндекс.Диске
    materials_folder_url?: string | null; // URL папки материалов на Яндекс.Диске
    auto_materials: number; // Автоматически привязывать материалы
    current_donations: number;
    status: string;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface Comments {
    id: number;
    user_id: number;
    commentable_type: string;
    commentable_id: number;
    content: string;
    parent_id?: number | null;
    status: string;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    comments?: Comments;
    users?: Users;
}

export interface Courses {
    id: number;
    title: string;
    slug: string;
    description?: string | null;
    short_description?: string | null;
    text?: string | null;
    max_participants?: number | null;
    status: string;
    category_id?: number | null;
    author_id: number;
    published_at?: string | null;
    sort_order: number;
    meta_title?: string | null;
    meta_description?: string | null;
    zoom_link?: string | null;
    materials_folder_id?: string | null; // ID папки материалов на Яндекс.Диске
    materials_folder_url?: string | null; // URL папки материалов на Яндекс.Диске
    auto_materials: number; // Автоматически привязывать материалы
    product_level?: number | null;
    is_hidden: number;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    users?: Users;
    categories?: Categories;
}

export interface Favorites {
    id: number;
    user_id: number;
    favorable_type: string;
    favorable_id: number;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    users?: Users;
}

export interface JobBatches {
    id: string;
    name: string;
    total_jobs: number;
    pending_jobs: number;
    failed_jobs: number;
    failed_job_ids: string;
    options?: string | null;
    cancelled_at?: number | null;
    created_at: number;
    finished_at?: number | null;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Jobs {
    id: number;
    queue: string;
    payload: string;
    attempts: number;
    reserved_at?: number | null;
    available_at: number;
    created_at: number;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Likes {
    id: number;
    user_id: number;
    likeable_type: string;
    likeable_id: number;
    type: string;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    users?: Users;
}

export interface Meetings {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    image?: string | null;
    date: string;
    start_time?: string | null;
    end_time?: string | null;
    format: string;
    platform?: string | null; // Название платформы для онлайн встреч
    join_url?: string | null; // Ссылка для присоединения к онлайн встрече
    location?: string | null;
    notes?: string | null;
    max_participants?: number | null;
    status: string;
    user_id: number;
    category_id?: number | null;
    last_reminder_sent?: string | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    categories?: Categories;
    users?: Users;
}

export interface News {
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt?: string | null;
    image?: string | null;
    type: string;
    priority: string;
    is_published: number;
    is_featured: number;
    is_pinned: number;
    published_at?: string | null;
    author_id: number;
    meta_data?: any | null;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    users?: Users;
}

export interface Notifications {
    id: string;
    type: string;
    notifiable_type: string;
    notifiable_id: number;
    data: string;
    read_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
}

export interface Products {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    price: number;
    currency: string;
    duration_days: number;
    level: number;
    features?: any | null;
    permissions?: any | null; // Массив разрешений доступа к контенту
    is_active: number;
    is_trial: number;
    trial_days: number;
    is_auto_activate: number;
    is_one_time: number;
    is_transitional: number;
    sort_order: number;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface Sessions {
    id: string;
    user_id?: number | null;
    ip_address?: string | null;
    user_agent?: string | null;
    payload: string;
    last_activity: number;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface SocialAccounts {
    id: number;
    user_id: number;
    provider: string;
    provider_id: string;
    provider_name?: string | null;
    provider_email?: string | null;
    provider_avatar?: string | null;
    access_token?: string | null;
    refresh_token?: string | null;
    token_expires_at?: string | null;
    provider_data?: any | null;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    users?: Users;
}

export interface Subscriptions {
    id: number;
    user_id: number;
    product_id: number;
    status: string;
    starts_at?: string | null;
    expires_at?: string | null;
    cancelled_at?: string | null;
    amount: number;
    currency: string;
    payment_method?: string | null;
    payment_id?: string | null;
    trial_ends_at?: string | null;
    auto_renew: number;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    products?: Products;
    users?: Users;
}

export interface Transactions {
    id: number;
    user_id: number;
    type: string;
    amount: number;
    description: string;
    status: string;
    payment_id?: string | null;
    payment_method?: string | null;
    related_type?: string | null;
    related_id?: number | null;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
    users?: Users;
}

export interface Users {
    id: number;
    email: string;
    email_verified_at?: string | null;
    password: string;
    balance: number;
    firstname?: string | null;
    lastname?: string | null;
    phone?: string | null;
    avatar?: string | null;
    bio?: string | null;
    auto: number;
    psy_lance: number;
    notification_preferences?: any | null;
    last_notification_read_at?: string | null;
    remember_token?: string | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface Videos {
    id: number;
    external_id?: string | null;
    title: string;
    slug: string;
    description?: string | null;
    tags?: string | null;
    notes?: string | null;
    meta_title?: string | null;
    meta_description?: string | null;
    video_url?: string | null;
    thumbnail?: string | null;
    duration_minutes: number;
    status: string;
    video_folder_id?: number | null;
    sort_order: number;
    is_free: number;
    view_count: number;
    published_at?: string | null;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
    videoFolders?: VideoFolders;
}

// ===========================================
// Pivot таблицы (связи many-to-many)
// ===========================================

export interface ClubMeetings {
    id: number;
    club_id: number;
    title?: string | null;
    description?: string | null;
    materials_link?: string | null;
    materials_type: string;
    materials_config?: any | null;
    has_materials: number;
    date: string;
    start_time: string;
    end_time: string;
    speakers: string;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
}

export interface ClubParticipants {
    id: number;
    club_id: number;
    user_id: number;
    role: string;
    joined_at: string;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
}

export interface CourseContents {
    id: number;
    course_id: number;
    title: string;
    description?: string | null;
    date: string;
    start_time?: string | null;
    end_time?: string | null;
    speakers?: string | null;
    section?: string | null;
    link?: string | null;
    materials_link?: string | null;
    materials_type: string;
    materials_config?: any | null;
    has_materials: number;
    is_active: number;
    created_at?: string | null;
    updated_at?: string | null;
    deleted_at?: string | null;
}

export interface MeetingParticipants {
    id: number;
    meeting_id: number;
    user_id: number;
    status: string;
    joined_at: string;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface UserCourses {
    id: number;
    user_id: number;
    course_id: number;
    status: string;
    joined_at: string;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface UserVideoProgress {
    id: number;
    user_id: number;
    video_id: number;
    progress_seconds: number;
    completed: number;
    last_watched_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

export interface VideoFolders {
    id: number;
    name: string;
    slug: string;
    description?: string | null;
    external_id?: string | null;
    image?: string | null;
    parent_id?: number | null;
    sort_order: number;
    is_active: number;
    deleted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
}

// ===========================================
// Утилитарные типы
// ===========================================

// Типы для создания записей (без id, timestamps)
export type CreateUser = Omit<Users, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateClub = Omit<Clubs, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateProduct = Omit<Products, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateSubscription = Omit<Subscriptions, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateTransaction = Omit<Transactions, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateMeeting = Omit<Meetings, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateCourse = Omit<Courses, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateVideo = Omit<Videos, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateBlog = Omit<Blogs, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateComment = Omit<Comments, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateLike = Omit<Likes, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;
export type CreateFavorite = Omit<Favorites, 'id' | 'created_at' | 'updated_at' | 'deleted_at'>;

// Типы для обновления записей (все поля опциональны кроме id)
export type UpdateUser = Partial<Omit<Users, 'id'>> & { id: number };
export type UpdateClub = Partial<Omit<Clubs, 'id'>> & { id: number };
export type UpdateProduct = Partial<Omit<Products, 'id'>> & { id: number };
export type UpdateSubscription = Partial<Omit<Subscriptions, 'id'>> & { id: number };
export type UpdateTransaction = Partial<Omit<Transactions, 'id'>> & { id: number };
export type UpdateMeeting = Partial<Omit<Meetings, 'id'>> & { id: number };
export type UpdateCourse = Partial<Omit<Courses, 'id'>> & { id: number };
export type UpdateVideo = Partial<Omit<Videos, 'id'>> & { id: number };
export type UpdateBlog = Partial<Omit<Blogs, 'id'>> & { id: number };
export type UpdateComment = Partial<Omit<Comments, 'id'>> & { id: number };
export type UpdateLike = Partial<Omit<Likes, 'id'>> & { id: number };
export type UpdateFavorite = Partial<Omit<Favorites, 'id'>> & { id: number };

// Типы для API ответов
export type ApiResponse<T> = {
    data: T;
    message?: string;
    status: 'success' | 'error';
};

export type PaginatedResponse<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
};

// Типы для фильтрации и поиска
export type PaginationParams = {
    page?: number;
    per_page?: number;
};

export type SortParams = {
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
};

export type SearchParams = {
    search?: string;
    filters?: Record<string, any>;
} & PaginationParams & SortParams;
