import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/app/home'
  },
  // Аутентификация
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/LoginPage.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/RegisterPage.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: () => import('@/views/auth/ForgotPasswordPage.vue'),
    meta: { requiresGuest: true }
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: () => import('@/views/auth/ResetPasswordPage.vue'),
    meta: { requiresGuest: true }
  },
  // Основные разделы с боковым меню
  {
    path: '/app/',
    component: () => import('@/views/AppLayout.vue'), 
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/app/home'
      },
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/HomePage.vue')
      },
      {
        path: 'videos',
        name: 'Videos',
        component: () => import('@/views/VideosPage.vue')
      },
      {
        path: 'courses',
        name: 'Courses',
        component: () => import('@/views/CoursesPage.vue')
      },
      {
        path: 'clubs',
        name: 'Clubs',
        component: () => import('@/views/ClubsPage.vue')
      },
      {
        path: 'meetings',
        name: 'Meetings',
        component: () => import('@/views/MeetingsPage.vue')
      },
      {
        path: 'blog',
        name: 'Blog',
        component: () => import('@/views/BlogPage.vue')
      },
      {
        path: 'news',
        name: 'News',
        component: () => import('@/views/NewsPage.vue')
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/ProfilePage.vue')
      },
      {
        path: 'subscriptions',
        name: 'Subscriptions',
        component: () => import('@/views/SubscriptionsPage.vue'),
      },
      {
        path: 'balance',
        name: 'Balance',
        component: () => import('@/views/BalancePage.vue'),
      },
      // Детальные страницы теперь тоже здесь
      {
        path: 'video/:id',
        name: 'VideoDetail',
        component: () => import('@/views/VideoDetailPage.vue'),
      },
      {
        path: 'course/:id',
        name: 'CourseDetail',
        component: () => import('@/views/CourseDetailPage.vue'),
      },
      {
        path: 'club/:id',
        name: 'ClubDetail',
        component: () => import('@/views/ClubDetailPage.vue'),
      },
      {
        path: 'meeting/:id',
        name: 'MeetingDetail',
        component: () => import('@/views/MeetingDetailPage.vue'),
      },
      {
        path: 'blog/:id',
        name: 'BlogDetail',
        component: () => import('@/views/BlogDetailPage.vue'),
      },
      {
        path: 'news/:slug',
        name: 'NewsDetail',
        component: () => import('@/views/NewsDetailPage.vue'),
      },
      {
        path: 'meetings/create',
        name: 'CreateMeeting',
        component: () => import('@/views/CreateMeetingPage.vue'),
      },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Навигационные хуки для проверки аутентификации
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Инициализируем store если еще не инициализирован
  if (!authStore.isAuthenticated) {
    authStore.initialize()
  }
  
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const requiresGuest = to.matched.some(record => record.meta.requiresGuest)
  
  if (requiresAuth && !authStore.isAuthenticated) {
    // Перенаправляем на страницу входа если требуется аутентификация
    next('/login')
  } else if (requiresGuest && authStore.isAuthenticated) {
    // Перенаправляем на главную если пользователь уже авторизован
    next('/app/home')
  } else {
    next()
  }
})

export default router
