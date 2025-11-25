import { apiClient, ApiUtils, type ApiResponse, type ApiPaginatedResponse, type ApiPagination } from './api'

// Типы согласно новой API документации
export interface SearchResult {
  videos: any[]
  courses: any[]
  clubs: any[]
  meetings: any[]
  news: any[]
  blog: any[]
}

export interface GlobalSearchResponse {
  query: string
  total_results: number
  results: SearchResult
  user: {
    subscription_level: number
    permissions: string[]
  }
}

export interface SearchSuggestionsResponse {
  query: string
  suggestions: string[]
}

/**
 * Сервис для работы с поиском согласно новой API документации
 */
export class SearchService {
  /**
   * Глобальный поиск по всему контенту
   */
  async globalSearch(params: {
    query: string
    per_page?: number
  }): Promise<GlobalSearchResponse> {
    const response = await apiClient.get<ApiResponse<GlobalSearchResponse>>('/search/global', { params })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Автодополнение для поиска
   */
  async getSuggestions(query: string): Promise<SearchSuggestionsResponse> {
    const response = await apiClient.get<ApiResponse<SearchSuggestionsResponse>>('/search/suggestions', {
      params: { query }
    })
    return ApiUtils.handleResponse(response)
  }

  /**
   * Поиск по видео
   */
  async searchVideos(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/videos', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'videos')
  }

  /**
   * Поиск по курсам
   */
  async searchCourses(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/courses', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'courses')
  }

  /**
   * Поиск по клубам
   */
  async searchClubs(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/clubs', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'clubs')
  }

  /**
   * Поиск по встречам
   */
  async searchMeetings(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/meetings', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'meetings')
  }

  /**
   * Поиск по новостям
   */
  async searchNews(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/news', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'news')
  }

  /**
   * Поиск по блогу
   */
  async searchBlog(params: {
    query: string
    page?: number
    per_page?: number
  }): Promise<{ data: any[], pagination: ApiPagination }> {
    const response = await apiClient.get<ApiPaginatedResponse<any>>('/search/blog', { params })
    return ApiUtils.handlePaginatedResponse<any>(response, 'blog')
  }
}

// Экспортируем единственный экземпляр сервиса
export const searchService = new SearchService()
export default searchService
