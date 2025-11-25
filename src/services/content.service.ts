import { apiClient, ApiUtils, type ApiResponse, type ApiPaginatedResponse, type ApiPagination } from './api'

// Типы для контента согласно API документации
export interface NewsItem {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  image_url: string
  type: string
  type_label: string
  priority: string
  priority_label: string
  priority_color: string
  is_featured: boolean
  is_pinned: boolean
  published_at: string
  formatted_published_at: string
  author: {
    id: number
    firstname: string
    lastname: string
    name: string
    avatar_url: string
  }
  is_organization_author: boolean
  likes_count: number
  dislikes_count: number
  is_liked: boolean
  is_disliked: boolean
  views_count: number
  created_at: string
  updated_at: string
}

export interface BlogItem {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  thumbnail: string
  status: string
  status_label: string
  category: {
    id: number
    name: string
    slug: string
  }
  author: {
    id: number
    firstname: string
    lastname: string
    avatar: string
  }
  published_at: string
  meta_title: string
  meta_description: string
  views_count: number
  likes_count: number
  dislikes_count: number
  is_liked: boolean
  is_disliked: boolean
  comments_count: number
  created_at: string
  updated_at: string
}

export interface Comment {
  id: number
  content: string
  status: string
  user: {
    id: number
    firstname: string
    lastname: string
    avatar: string
  }
  parent_id: number | null
  likes_count: number
  is_liked: boolean
  replies: Comment[]
  created_at: string
  updated_at: string
}

export interface MeetingItem {
  id: number
  name: string
  slug: string
  description: string
  image: string
  date: string
  formatted_date: string
  start_time: string
  end_time: string
  formatted_start_time: string
  formatted_end_time: string
  duration: string
  format: string
  format_label: string
  platform: string
  join_url: string
  location?: string
  max_participants: number
  status: string
  status_label: string
  notes?: string
  organizer: {
    id: number
    firstname: string
    lastname: string
    avatar: string
  }
  category: {
    id: number
    name: string
    slug: string
  }
  participants_count: number
  comments_count: number
  is_upcoming: boolean
  is_past: boolean
  is_today: boolean
  is_organizer: boolean
  is_favorited_by_user: boolean
  likes_count: number
  is_liked: boolean
  created_at: string
  updated_at: string
}

export interface CourseItem {
  id: number
  title: string
  slug: string
  description: string
  short_description: string
  text: string
  image: string
  max_participants: number
  status: string
  status_label: string
  published_at: string
  formatted_published_at: string
  sort_order: number
  meta_title: string
  meta_description: string
  zoom_link: string
  materials_folder_url: string
  auto_materials: boolean
  product_level: number
  is_hidden: boolean
  author: {
    id: number
    firstname: string
    lastname: string
    avatar: string
  }
  category: {
    id: number
    name: string
    slug: string
  }
  is_favorited_by_user: boolean
  created_at: string
  updated_at: string
}

export interface Club {
  id: number
  name: string
  slug: string
  description: string
  image: string
  zoom_link: string
  materials_folder_url: string
  auto_materials: boolean
  current_donations: number
  formatted_current_donations: string
  status: string
  product_level: number
  owner: {
    id: number
    firstname: string
    lastname: string
    avatar: string
  }
  is_favorited_by_user: boolean
  created_at: string
  updated_at: string
}

export interface VideoCategory {
  id: number
  name: string
  slug: string
  description?: string
  thumbnail?: string
  videos_count: number
  subcategories_count: number
  total_videos_count: number
  created_at: string
  updated_at: string
  subcategories?: VideoCategory[]
}

export interface Video {
  id: number
  title: string
  slug: string
  description: string
  video_url?: string
  thumbnail_url: string
  duration_minutes: number
  formatted_duration: string
  view_count: number
  is_free: boolean
  can_watch: boolean
  video_folder: {
    id: number
    name: string
    slug: string
  }
  published_at: string
}

/**
 * Сервис для работы с контентом согласно новой API документации
 */
export class ContentService {
  // ===== БЛОГ =====

  /**
   * Получение списка статей блога
   */
  async getBlogPosts(params?: {
    page?: number
    per_page?: number
    category_id?: number
    author_id?: number
    search?: string
  }): Promise<{ data: BlogItem[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<BlogItem>>('/blog', { params })
    return ApiUtils.handlePaginatedResponse<BlogItem>(response, 'blogs')
  }

  /**
   * Получение статьи блога по slug
   */
  async getBlogPostBySlug(slug: string): Promise<BlogItem> {
    const response = await apiClient.get<ApiResponse<BlogItem>>(`/blog/${slug}`)
    return ApiUtils.handleResponse<BlogItem>(response)
  }

  /**
   * Создание статьи блога
   */
  async createBlogPost(data: {
    title: string
    content: string
    excerpt: string
    category_id: number
    status: string
    meta_title?: string
    meta_description?: string
  }): Promise<BlogItem> {
    const response = await apiClient.post<ApiResponse<BlogItem>>('/blog', data)
    return ApiUtils.handleResponse<BlogItem>(response)
  }

  /**
   * Обновление статьи блога
   */
  async updateBlogPost(slug: string, data: Partial<{
    title: string
    content: string
    excerpt: string
    category_id: number
    status: string
    meta_title: string
    meta_description: string
  }>): Promise<BlogItem> {
    const response = await apiClient.put<ApiResponse<BlogItem>>(`/blog/${slug}`, data)
    return ApiUtils.handleResponse<BlogItem>(response)
  }

  /**
   * Удаление статьи блога
   */
  async deleteBlogPost(slug: string): Promise<void> {
    const response = await apiClient.delete<ApiResponse>(`/blog/${slug}`)
    ApiUtils.handleResponse(response)
  }

  /**
   * Лайк статьи блога
   */
  async likeBlogPost(blogSlug: string): Promise<void> {
    const response = await apiClient.post<ApiResponse>(`/blog/${blogSlug}/like`)
    ApiUtils.handleResponse(response)
  }

  /**
   * Дизлайк статьи блога
   */
  async dislikeBlogPost(blogSlug: string): Promise<void> {
    const response = await apiClient.post<ApiResponse>(`/blog/${blogSlug}/dislike`)
    ApiUtils.handleResponse(response)
  }

  // ===== ВСТРЕЧИ =====

  /**
   * Получение списка встреч
   */
  async getMeetings(params?: {
    page?: number
    per_page?: number
    search?: string
    category_id?: number
    status?: string
    format?: string
    date_from?: string
    date_to?: string
    sort?: string
    order?: string
  }): Promise<{ data: MeetingItem[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<MeetingItem>>('/meetings', { params })
    return ApiUtils.handlePaginatedResponse<MeetingItem>(response, 'meetings')
  }

  /**
   * Получение встречи по slug
   */
  async getMeetingBySlug(slug: string): Promise<MeetingItem> {
    const response = await apiClient.get<ApiResponse<MeetingItem>>(`/meetings/${slug}`)
    return ApiUtils.handleResponse<MeetingItem>(response)
  }

  /**
   * Регистрация на встречу
   */
  async registerForMeeting(slug: string): Promise<{ is_registered: boolean }> {
    const response = await apiClient.post<ApiResponse<{ is_registered: boolean }>>(`/meetings/${slug}/register`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Отмена регистрации на встречу
   */
  async unregisterFromMeeting(slug: string): Promise<{ is_registered: boolean }> {
    const response = await apiClient.delete<ApiResponse<{ is_registered: boolean }>>(`/meetings/${slug}/unregister`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Донат во встречу
   */
  async donateToMeeting(slug: string, amount: number): Promise<{
    new_balance: number
    formatted_balance: string
    transaction_id: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      new_balance: number
      formatted_balance: string
      transaction_id: number
    }>>(`/meetings/${slug}/donate`, { amount })
    return ApiUtils.handleResponse(response)
  }

  // ===== КУРСЫ =====

  /**
   * Получение списка курсов
   */
  async getCourses(params?: {
    page?: number
    per_page?: number
    search?: string
    category_id?: number
    status?: string
    sort?: string
    order?: string
  }): Promise<{ data: CourseItem[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<CourseItem>>('/courses', { params })
    return ApiUtils.handlePaginatedResponse<CourseItem>(response, 'courses')
  }

  /**
   * Получение курса по slug
   */
  async getCourseBySlug(slug: string): Promise<CourseItem> {
    const response = await apiClient.get<ApiResponse<{ course: CourseItem }>>(`/courses/${slug}`)
    return (ApiUtils.handleResponse(response) as any).course
  }

  /**
   * Получение категорий курсов
   */
  async getCourseCategories(): Promise<{ id: number; name: string; slug: string; courses_count: number }[]> {
    const response = await apiClient.get<ApiResponse<{ categories: { id: number; name: string; slug: string; courses_count: number }[] }>>('/courses/categories')
    return ApiUtils.handleResponse(response).categories
  }

  /**
   * Донат в курс
   */
  async donateToCourse(slug: string, amount: number): Promise<{
    new_balance: number
    formatted_balance: string
    transaction_id: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      new_balance: number
      formatted_balance: string
      transaction_id: number
    }>>(`/courses/${slug}/donate`, { amount })
    return ApiUtils.handleResponse(response)
  }

  // ===== КЛУБЫ =====

  /**
   * Получение списка клубов
   */
  async getClubs(params?: {
    page?: number
    per_page?: number
    search?: string
    status?: string
    sort?: string
    order?: string
  }): Promise<{ data: Club[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Club>>('/clubs', { params })
    return ApiUtils.handlePaginatedResponse<Club>(response, 'clubs')
  }

  /**
   * Получение клуба по slug
   */
  async getClubBySlug(slug: string): Promise<Club> {
    const response = await apiClient.get<ApiResponse<{ club: Club }>>(`/clubs/${slug}`)
    return (ApiUtils.handleResponse(response) as any).club
  }

  /**
   * Получение статистики клуба
   */
  async getClubStats(slug: string): Promise<{
    participants_count: number
    meetings_count: number
    next_meeting?: {
      id: number
      name: string
      date: string
      start_time: string
    }
  }> {
    const response = await apiClient.get<ApiResponse<{
      participants_count: number
      meetings_count: number
      next_meeting?: {
        id: number
        name: string
        date: string
        start_time: string
      }
    }>>(`/clubs/${slug}/stats`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Донат в клуб
   */
  async donateToClub(slug: string, amount: number): Promise<{
    new_balance: number
    formatted_balance: string
    transaction_id: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      new_balance: number
      formatted_balance: string
      transaction_id: number
    }>>(`/clubs/${slug}/donate`, { amount })
    return ApiUtils.handleResponse(response)
  }

  // ===== ВИДЕО =====

  /**
   * Получение списка видео
   */
  async getVideos(params?: {
    page?: number
    per_page?: number
    search?: string
    video_folder_id?: number
    is_free?: boolean
    sort_by?: string
    sort_direction?: string
  }): Promise<{ data: Video[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Video>>('/videos', { params })
    return ApiUtils.handlePaginatedResponse<Video>(response, 'videos')
  }

  /**
   * Получение видео по slug
   */
  async getVideoBySlug(slug: string): Promise<Video> {
    const response = await apiClient.get<ApiResponse<Video>>(`/videos/${slug}`)
    return ApiUtils.handleResponse<Video>(response)
  }

  /**
   * Получение видео из папки для навигации
   */
  async getFolderVideos(slug: string): Promise<Video[]> {
    const response = await apiClient.get<ApiResponse<Video[]>>(`/videos/${slug}/folder-videos`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение следующего видео в папке
   */
  async getNextVideo(slug: string): Promise<Video> {
    const response = await apiClient.get<ApiResponse<Video>>(`/videos/${slug}/next`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение предыдущего видео в папке
   */
  async getPreviousVideo(slug: string): Promise<Video> {
    const response = await apiClient.get<ApiResponse<Video>>(`/videos/${slug}/previous`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение категорий видео
   */
  async getVideoCategories(): Promise<VideoCategory[]> {
    const response = await apiClient.get<ApiResponse<{ categories: VideoCategory[] }>>('/videos/categories')
    return ApiUtils.handleResponse(response).categories
  }

  /**
   * Получение видео по категории
   */
  async getVideosByCategory(categorySlug: string, params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: Video[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Video>>(`/videos/category/${categorySlug}`, { params })
    return ApiUtils.handlePaginatedResponse<Video>(response, 'videos')
  }

  /**
   * Получение видео по подкатегории
   */
  async getVideosBySubcategory(categorySlug: string, subcategorySlug: string, params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: Video[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Video>>(`/videos/category/${categorySlug}/subcategory/${subcategorySlug}`, { params })
    return ApiUtils.handlePaginatedResponse<Video>(response, 'videos')
  }

  /**
   * Лайк видео
   */
  async likeVideo(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/videos/${slug}/like`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Дизлайк видео
   */
  async dislikeVideo(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/videos/${slug}/dislike`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Увеличить счетчик просмотров
   */
  async incrementVideoViews(slug: string): Promise<void> {
    const response = await apiClient.post<ApiResponse>(`/videos/${slug}/views`)
    ApiUtils.handleResponse(response)
  }

  // ===== КОММЕНТАРИИ =====

  /**
   * Получение комментариев к встрече
   */
  async getMeetingComments(meetingSlug: string, params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>(`/meetings/${meetingSlug}/comments`, { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'comments')
  }

  /**
   * Добавление комментария к встрече
   */
  async addMeetingComment(meetingSlug: string, content: string): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(`/meetings/${meetingSlug}/comments`, { content })
    return ApiUtils.handleResponse<any>(response)
  }

  /**
   * Добавление ответа на комментарий
   */
  async addCommentReply(meetingSlug: string, commentId: number, content: string): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(`/meetings/${meetingSlug}/comments/${commentId}/replies`, { content })
    return ApiUtils.handleResponse<any>(response)
  }

  /**
   * Лайк комментария
   */
  async likeComment(commentId: number): Promise<void> {
    const response = await apiClient.post<ApiResponse>(`/comments/${commentId}/like`)
    ApiUtils.handleResponse(response)
  }

  /**
   * Получение статуса лайков комментария
   */
  async getCommentLikeStatus(commentId: number): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.get<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/comments/${commentId}/like-status`)
    return ApiUtils.handleResponse(response)
  }

  // ===== ЛАЙКИ =====

  /**
   * Переключение лайка/дизлайка для объекта
   */
  async toggleLike(likeableId: number, likeableType: string, type: 'like' | 'dislike'): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>('/likes/toggle', {
      likeable_id: likeableId,
      likeable_type: likeableType,
      type: type
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение статуса лайков для объекта
   */
  async getLikeStatus(likeableId: number, likeableType: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.get<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/likes/status?likeable_id=${likeableId}&likeable_type=${likeableType}`)
    return ApiUtils.handleResponse(response)
  }

  // ===== НОВОСТИ =====

  /**
   * Получение списка новостей
   */
  async getNews(params?: {
    page?: number
    per_page?: number
    type?: string
    priority?: string
    featured?: boolean
    pinned?: boolean
  }): Promise<{ data: NewsItem[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<NewsItem>>('/news', { params })
    return ApiUtils.handlePaginatedResponse<NewsItem>(response, 'news')
  }

  /**
   * Получение новости по slug
   */
  async getNewsBySlug(slug: string): Promise<NewsItem> {
    const response = await apiClient.get<ApiResponse<{ news: NewsItem }>>(`/news/${slug}`)
    const result = ApiUtils.handleResponse(response)
    return (result as any).news
  }

  /**
   * Лайк новости
   */
  async likeNews(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/news/${slug}/like`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Дизлайк новости
   */
  async dislikeNews(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/news/${slug}/dislike`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение статуса лайков новости
   */
  async getNewsLikeStatus(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.get<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/news/${slug}/like-status`)
    return ApiUtils.handleResponse(response)
  }

  // ===== БЛОГ =====

  /**
   * Получение списка статей блога
   */
  async getBlog(params?: {
    page?: number
    per_page?: number
    category_id?: number
    author_id?: number
    search?: string
  }): Promise<{ data: BlogItem[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<BlogItem>>('/blog', { params })
    return ApiUtils.handlePaginatedResponse<BlogItem>(response, 'blogs')
  }

  /**
   * Получение категорий блога
   */
  async getBlogCategories(): Promise<{ id: number; name: string; slug: string; description: string; parent_id: number | null; sort_order: number; is_active: boolean; created_at: string; updated_at: string }[]> {
    const response = await apiClient.get<ApiResponse<{ categories: { id: number; name: string; slug: string; description: string; parent_id: number | null; sort_order: number; is_active: boolean; created_at: string; updated_at: string }[] }>>('/blog/categories')
    return ApiUtils.handleResponse(response).categories
  }

  /**
   * Получение комментариев к статье блога
   */
  async getBlogComments(slug: string, params?: {
    page?: number
    per_page?: number
  }): Promise<{ data: Comment[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<Comment>>(`/blog/${slug}/comments`, { params })
    return ApiUtils.handlePaginatedResponse<Comment>(response, 'comments')
  }

  /**
   * Добавление комментария к статье блога
   */
  async addBlogComment(slug: string, content: string, parentId?: number): Promise<Comment> {
    const response = await apiClient.post<ApiResponse<Comment>>(`/blog/${slug}/comments`, {
      content,
      parent_id: parentId
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Лайк статьи блога
   */
  async likeBlog(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/blog/${slug}/like`)
    return ApiUtils.handleResponse(response)
  }

  /**
   * Дизлайк статьи блога
   */
  async dislikeBlog(slug: string): Promise<{
    is_liked: boolean
    is_disliked: boolean
    likes_count: number
    dislikes_count: number
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_liked: boolean
      is_disliked: boolean
      likes_count: number
      dislikes_count: number
    }>>(`/blog/${slug}/dislike`)
    return ApiUtils.handleResponse(response)
  }

  // ===== ИЗБРАННОЕ =====

  /**
   * Переключение состояния избранного
   */
  async toggleFavorite(favorableId: number, favorableType: string): Promise<{
    is_favorited: boolean
    message: string
  }> {
    const response = await apiClient.post<ApiResponse<{
      is_favorited: boolean
      message: string
    }>>('/favorites/toggle', {
      favorable_id: favorableId,
      favorable_type: favorableType
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение всех избранных элементов
   */
  async getFavorites(): Promise<any[]> {
    const response = await apiClient.get<ApiResponse<any[]>>('/favorites')
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение избранного по типу
   */
  async getFavoritesByType(type: string): Promise<any[]> {
    const response = await apiClient.get<ApiResponse<any[]>>('/favorites/by-type', {
      params: { type }
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Проверка, добавлен ли объект в избранное
   */
  async checkFavorite(favorableId: number, favorableType: string): Promise<{
    is_favorited: boolean
  }> {
    const response = await apiClient.get<ApiResponse<{
      is_favorited: boolean
    }>>('/favorites/check', {
      params: { favorable_id: favorableId, favorable_type: favorableType }
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Получение статистики избранного
   */
  async getFavoritesStats(): Promise<{
    total_favorites: number
    favorites_by_type: Record<string, number>
  }> {
    const response = await apiClient.get<ApiResponse<{
      total_favorites: number
      favorites_by_type: Record<string, number>
    }>>('/favorites/stats')
    return ApiUtils.handleResponse(response)
  }
}

// Экспортируем единственный экземпляр сервиса
export const contentService = new ContentService()
export default contentService
