import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { contentService } from '@/services/content.service'
import type { NewsItem, BlogItem, MeetingItem, CourseItem, Club, Video, VideoCategory } from '@/services/content.service'
import { ApiUtils } from '@/services/api'

/**
 * Store для управления состоянием контента
 */
export const useContentStore = defineStore('content', () => {
  // Состояние
  const news = ref<NewsItem[]>([])
  const blogPosts = ref<BlogItem[]>([])
  const meetings = ref<MeetingItem[]>([])
  const courses = ref<CourseItem[]>([])
  const clubs = ref<Club[]>([])
  const videos = ref<Video[]>([])
  const relatedVideos = ref<Video[]>([])
  const videoCategories = ref<VideoCategory[]>([])
  const blogCategories = ref<{id: number, name: string, slug: string}[]>([])

  // Пагинация
  const newsPagination = ref<any>(null)
  const blogPagination = ref<any>(null)
  const meetingsPagination = ref<any>(null)
  const coursesPagination = ref<any>(null)

  // Текущие элементы
  const currentNews = ref<NewsItem | null>(null)
  const selectedBlogPost = ref<BlogItem | null>(null)
  const selectedMeeting = ref<MeetingItem | null>(null)
  const selectedCourse = ref<CourseItem | null>(null)
  const selectedClub = ref<Club | null>(null)
  const selectedVideo = ref<Video | null>(null)


  // Популярный контент
  const popularContent = ref({
    videos: [] as any[],
    courses: [] as any[],
    meetings: [] as any[]
  })

  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Геттеры
  const featuredNews = computed(() => news.value.filter(item => item.is_featured))
  const pinnedNews = computed(() => news.value.filter(item => item.is_pinned))
  const publishedBlogPosts = computed(() => blogPosts.value.filter(item => item.status === 'published'))

  // ===== НОВОСТИ =====

  /**
   * Загрузка новостей
   */
  const loadNews = async (params?: {
    page?: number
    per_page?: number
    type?: string
    priority?: string
    featured?: boolean
    pinned?: boolean
  }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await contentService.getNews(params)
      news.value = response.data
      newsPagination.value = response.pagination

      return response
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки новостей'
        if (apiResponse.errors) {
          error.value += '\n' + ApiUtils.formatErrors(apiResponse.errors)
        }
      } else {
        error.value = err.message || 'Ошибка загрузки новостей'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка новости по slug
   */
  const loadNewsBySlug = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null

      const newsItem = await contentService.getNewsBySlug(slug)
      currentNews.value = newsItem

      return newsItem
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки новости'
      } else {
        error.value = err.message || 'Ошибка загрузки новости'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Лайк новости
   */
  const likeNews = async (newsSlug: string) => {
    try {
      await contentService.likeNews(newsSlug)

      // Обновляем локальное состояние
      const newsItem = news.value.find(item => item.slug === newsSlug)
      if (newsItem) {
        newsItem.is_liked = true
        newsItem.is_disliked = false
        newsItem.likes_count++
        if (newsItem.is_disliked) {
          newsItem.dislikes_count--
        }
      }

      if (currentNews.value?.slug === newsSlug) {
        currentNews.value.is_liked = true
        currentNews.value.is_disliked = false
        currentNews.value.likes_count++
        if (currentNews.value.is_disliked) {
          currentNews.value.dislikes_count--
        }
      }
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка постановки лайка'
      } else {
        error.value = err.message || 'Ошибка постановки лайка'
      }
      throw err
    }
  }

  /**
   * Дизлайк новости
   */
  const dislikeNews = async (newsSlug: string) => {
    try {
      await contentService.dislikeNews(newsSlug)

      // Обновляем локальное состояние
      const newsItem = news.value.find(item => item.slug === newsSlug)
      if (newsItem) {
        newsItem.is_disliked = true
        newsItem.is_liked = false
        newsItem.dislikes_count++
        if (newsItem.is_liked) {
          newsItem.likes_count--
        }
      }

      if (currentNews.value?.slug === newsSlug) {
        currentNews.value.is_disliked = true
        currentNews.value.is_liked = false
        currentNews.value.dislikes_count++
        if (currentNews.value.is_liked) {
          currentNews.value.likes_count--
        }
      }
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка постановки дизлайка'
      } else {
        error.value = err.message || 'Ошибка постановки дизлайка'
      }
      throw err
    }
  }

  // ===== БЛОГ =====

  /**
   * Загрузка статей блога
   */
  const loadBlogPosts = async (params?: {
    page?: number
    per_page?: number
    category_id?: number
    author_id?: number
    search?: string
  }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await contentService.getBlogPosts(params)
      blogPosts.value = response.data
      blogPagination.value = response.pagination

      return response
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки статей блога'
        if (apiResponse.errors) {
          error.value += '\n' + ApiUtils.formatErrors(apiResponse.errors)
        }
      } else {
        error.value = err.message || 'Ошибка загрузки статей блога'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка статьи блога по slug
   */
  const loadBlogPostBySlug = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null

      const blogPost = await contentService.getBlogPostBySlug(slug)
      selectedBlogPost.value = blogPost

      return blogPost
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки статьи блога'
      } else {
        error.value = err.message || 'Ошибка загрузки статьи блога'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Лайк статьи блога
   */
  const likeBlogPost = async (blogSlug: string) => {
    try {
      await contentService.likeBlogPost(blogSlug)

      // Обновляем локальное состояние
      const blogPost = blogPosts.value.find(item => item.slug === blogSlug)
      if (blogPost) {
        blogPost.is_liked = true
        blogPost.is_disliked = false
        blogPost.likes_count++
        if (blogPost.is_disliked) {
          blogPost.dislikes_count--
        }
      }

      if (selectedBlogPost.value?.slug === blogSlug) {
        selectedBlogPost.value.is_liked = true
        selectedBlogPost.value.is_disliked = false
        selectedBlogPost.value.likes_count++
        if (selectedBlogPost.value.is_disliked) {
          selectedBlogPost.value.dislikes_count--
        }
      }
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка постановки лайка'
      } else {
        error.value = err.message || 'Ошибка постановки лайка'
      }
      throw err
    }
  }

  /**
   * Дизлайк статьи блога
   */
  const dislikeBlogPost = async (blogSlug: string) => {
    try {
      await contentService.dislikeBlogPost(blogSlug)

      // Обновляем локальное состояние
      const blogPost = blogPosts.value.find(item => item.slug === blogSlug)
      if (blogPost) {
        blogPost.is_disliked = true
        blogPost.is_liked = false
        blogPost.dislikes_count++
        if (blogPost.is_liked) {
          blogPost.likes_count--
        }
      }

      if (selectedBlogPost.value?.slug === blogSlug) {
        selectedBlogPost.value.is_disliked = true
        selectedBlogPost.value.is_liked = false
        selectedBlogPost.value.dislikes_count++
        if (selectedBlogPost.value.is_liked) {
          selectedBlogPost.value.likes_count--
        }
      }
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка постановки дизлайка'
      } else {
        error.value = err.message || 'Ошибка постановки дизлайка'
      }
      throw err
    }
  }

  /**
   * Загрузка категорий блога
   */
  const loadBlogCategories = async () => {
    try {
      isLoading.value = true
      error.value = null
      const categories = await contentService.getBlogCategories()
      blogCategories.value = categories
      return categories
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки категорий блога'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка категорий видео
   */
  const loadVideoCategories = async () => {
    try {
      isLoading.value = true
      error.value = null
      const categories = await contentService.getVideoCategories()
      videoCategories.value = categories
      return categories
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки категорий видео'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка подкатегорий видео
   */
  const loadVideoSubcategories = async (categorySlug: string) => {
    try {
      isLoading.value = true
      error.value = null
      const response = await contentService.getVideosByCategory(categorySlug)
      return response.data as unknown as VideoCategory[]
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки подкатегорий видео'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ===== ВСТРЕЧИ =====

  /**
   * Загрузка встреч
   */
  const loadMeetings = async (params?: {
    page?: number
    per_page?: number
  }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await contentService.getMeetings(params)
      meetings.value = response.data
      meetingsPagination.value = response.pagination

      return response
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки встреч'
        if (apiResponse.errors) {
          error.value += '\n' + ApiUtils.formatErrors(apiResponse.errors)
        }
      } else {
        error.value = err.message || 'Ошибка загрузки встреч'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка встречи по slug
   */
  const loadMeeting = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null
      const meeting = await contentService.getMeetingBySlug(slug)
      selectedMeeting.value = meeting
      return meeting
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки встречи'
      } else {
        error.value = err.message || 'Ошибка загрузки встречи'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ===== КУРСЫ =====

  /**
   * Загрузка курсов
   */
  const loadCourses = async (params?: {
    page?: number
    per_page?: number
  }) => {
    try {
      isLoading.value = true
      error.value = null

      const response = await contentService.getCourses(params)
      courses.value = response.data
      coursesPagination.value = response.pagination

      return response
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки курсов'
        if (apiResponse.errors) {
          error.value += '\n' + ApiUtils.formatErrors(apiResponse.errors)
        }
      } else {
        error.value = err.message || 'Ошибка загрузки курсов'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка курса по slug
   */
  const loadCourse = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null
      const course = await contentService.getCourseBySlug(slug)
      selectedCourse.value = course
      return course
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка загрузки курса'
      } else {
        error.value = err.message || 'Ошибка загрузки курса'
      }
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ===== КЛУБЫ =====
  
  /**
   * Загрузка клубов
   */
  const loadClubs = async (params?: any) => {
    try {
      isLoading.value = true
      error.value = null
      const response = await contentService.getClubs(params)
      clubs.value = response.data
      return response.data
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки клубов'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка клуба по слагу
   */
  const loadClub = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null
      const club = await contentService.getClubBySlug(slug)
      selectedClub.value = club
      return club
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки клуба'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Вступить в клуб
   */
  /**
   * Присоединение к клубу (удалено - больше не поддерживается в API)
   */
  const joinClub = async (clubId: number) => {
    console.warn('Метод joinClub больше не поддерживается в API')
  }

  /**
   * Покидание клуба (удалено - больше не поддерживается в API)
   */
  const leaveClub = async (clubId: number) => {
    console.warn('Метод leaveClub больше не поддерживается в API')
  }

  // ===== ВИДЕО =====

  /**
   * Загрузка видео
   */
  const loadVideos = async (params?: any) => {
    try {
      isLoading.value = true
      error.value = null
      const response = await contentService.getVideos(params)
      if (params?.page > 1) {
        videos.value = [...videos.value, ...response.data]
      } else {
        videos.value = response.data
      }
      return response
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки видео'
      throw err
    } finally {
      isLoading.value = false
    }
  }

   /**
   * Загрузка видео по слагу
   */
  const loadVideo = async (slug: string) => {
    try {
      isLoading.value = true
      error.value = null
      const video = await contentService.getVideoBySlug(slug)
      selectedVideo.value = video
      return video
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки видео'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Загрузка видео из той же папки
   */
  const loadFolderVideos = async (videoSlug: string) => {
    try {
      const videos = await contentService.getFolderVideos(videoSlug)
      relatedVideos.value = videos
      return videos
    } catch (err) {
      console.error('Ошибка загрузки видео из папки:', err)
      throw err
    }
  }

   // ===== ВСТРЕЧИ (действия) =====

  /**
   * Регистрация на встречу
   */
  /**
   * Регистрация на встречу
   */
  const registerMeeting = async (meetingSlug: string) => {
    try {
      await contentService.registerForMeeting(meetingSlug)
      // Можно обновить локальное состояние встречи
    } catch (err) {
      console.error('Ошибка регистрации на встречу:', err)
      throw err
    }
  }

  /**
   * Отмена регистрации на встречу
   */
  const unregisterMeeting = async (meetingSlug: string) => {
    try {
      await contentService.unregisterFromMeeting(meetingSlug)
      // Можно обновить локальное состояние встречи
    } catch (err) {
      console.error('Ошибка отмены регистрации:', err)
      throw err
    }
  }

  // ===== КУРСЫ (действия) =====
  
  /**
   * Запись на курс
   */
  /**
   * Запись на курс (удалено - больше не поддерживается в API)
   */
  const enrollCourse = async (courseId: number) => {
    console.warn('Метод enrollCourse больше не поддерживается в API')
  }

  /**
   * Отписка от курса (удалено - больше не поддерживается в API)
   */
  const unenrollCourse = async (courseId: number) => {
    console.warn('Метод unenrollCourse больше не поддерживается в API')
  }


  // ===== ПОДПИСКИ =====
  const subscriptionProducts = ref<any[]>([])

  /**
   * Загрузка продуктов подписки (удалено - перенесено в subscription service)
   */
  const loadSubscriptionProducts = async () => {
    console.warn('Метод loadSubscriptionProducts перенесен в subscription service')
    return []
  }

  // ===== БАЛАНС =====
  const transactions = ref<any[]>([])
  const transactionsPagination = ref<any>(null)

  /**
   * Загрузка транзакций (удалено - перенесено в balance service)
   */
  const loadTransactions = async (params?: { page?: number, per_page?: number }) => {
    console.warn('Метод loadTransactions перенесен в balance service')
    return []
  }


  // ===== ЛАЙКИ =====

  /**
   * Переключение лайка/дизлайка для объекта
   */
  const toggleLike = async (likeableId: number, likeableType: string, type: 'like' | 'dislike') => {
    try {
      const result = await contentService.toggleLike(likeableId, likeableType, type)

      // Обновляем локальное состояние в зависимости от типа объекта
      if (likeableType === 'App\\Models\\News') {
        const newsItem = news.value.find(item => item.id === likeableId)
        if (newsItem) {
          newsItem.is_liked = result.is_liked
          newsItem.is_disliked = result.is_disliked
          newsItem.likes_count = result.likes_count
          newsItem.dislikes_count = result.dislikes_count
        }
        if (currentNews.value?.id === likeableId) {
          currentNews.value.is_liked = result.is_liked
          currentNews.value.is_disliked = result.is_disliked
          currentNews.value.likes_count = result.likes_count
          currentNews.value.dislikes_count = result.dislikes_count
        }
      } else if (likeableType === 'App\\Models\\Blog') {
        const blogPost = blogPosts.value.find(item => item.id === likeableId)
        if (blogPost) {
          blogPost.is_liked = result.is_liked
          blogPost.is_disliked = result.is_disliked
          blogPost.likes_count = result.likes_count
          blogPost.dislikes_count = result.dislikes_count
        }
        if (selectedBlogPost.value?.id === likeableId) {
          selectedBlogPost.value.is_liked = result.is_liked
          selectedBlogPost.value.is_disliked = result.is_disliked
          selectedBlogPost.value.likes_count = result.likes_count
          selectedBlogPost.value.dislikes_count = result.dislikes_count
        }
      }

      return result
    } catch (err: any) {
      const apiResponse = err.response?.data
      if (apiResponse && !apiResponse.success) {
        error.value = apiResponse.message || 'Ошибка переключения лайка'
      } else {
        error.value = err.message || 'Ошибка переключения лайка'
      }
      throw err
    }
  }

  /**
   * Загрузка популярного контента
   */
  const loadPopularContent = async () => {
    try {
      isLoading.value = true
      error.value = null

      // Загружаем популярные новости (как замену видео)
      try {
        const newsResponse = await contentService.getNews({ per_page: 4 })
        popularContent.value.videos = newsResponse.data || []
      } catch (newsError) {
        console.warn('Ошибка загрузки новостей:', newsError)
        popularContent.value.videos = []
      }

      // Загружаем популярные курсы
      try {
        const coursesResponse = await contentService.getCourses({ per_page: 3 })
        popularContent.value.courses = coursesResponse.data || []
      } catch (courseError) {
        console.warn('Ошибка загрузки курсов:', courseError)
        popularContent.value.courses = []
      }

      // Загружаем популярные встречи
      try {
        const meetingsResponse = await contentService.getMeetings({ per_page: 3 })
        popularContent.value.meetings = meetingsResponse.data || []
      } catch (meetingError) {
        console.warn('Ошибка загрузки встреч:', meetingError)
        popularContent.value.meetings = []
      }

    } catch (err: any) {
      console.error('Общая ошибка загрузки популярного контента:', err)
      error.value = err.message || 'Ошибка загрузки популярного контента'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Очистка ошибки
   */
  const clearError = () => {
    error.value = null
  }

  return {
    // Состояние
    news,
    blogPosts,
    meetings,
    courses,
    clubs,
    videos,
    relatedVideos,
    videoCategories,
    blogCategories,
    newsPagination,
    blogPagination,
    meetingsPagination,
    coursesPagination,
    currentNews,
    selectedBlogPost,
    selectedMeeting,
    selectedCourse,
    selectedClub,
    selectedVideo,
    popularContent,
    isLoading,
    error,

    // Геттеры
    featuredNews,
    pinnedNews,
    publishedBlogPosts,

    // Действия
    loadNews,
    loadNewsBySlug,
    likeNews,
    dislikeNews,
    loadBlogPosts,
    loadBlogPostBySlug,
    loadBlogCategories,
    loadVideoCategories,
    loadVideoSubcategories,
    likeBlogPost,
    dislikeBlogPost,
    loadMeetings,
    loadMeeting,
    loadCourses,
    loadCourse,
    loadClubs,
    loadClub,
    joinClub,
    leaveClub,
    loadVideos,
    loadVideo,
    loadFolderVideos,
    registerMeeting,
    unregisterMeeting,
    enrollCourse,
    unenrollCourse,
    toggleLike,
    loadPopularContent,
    clearError,
    subscriptionProducts,
    loadSubscriptionProducts,
    transactions,
    transactionsPagination,
    loadTransactions
  }
})
