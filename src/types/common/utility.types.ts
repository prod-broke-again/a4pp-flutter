/**
 * Утилитарные типы
 * Принцип Single Responsibility: только вспомогательные типы
 */

// Утилитарные типы для работы с объектами
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type Required<T, K extends keyof T> = T & { [P in K]-?: T[P] }
export type PartialExcept<T, K extends keyof T> = Partial<T> & Pick<T, K>

// Типы для работы с массивами
export type NonEmptyArray<T> = [T, ...T[]]
export type ArrayElement<T> = T extends (infer U)[] ? U : never

// Типы для работы с функциями
export type AsyncFunction<T = any, R = any> = (...args: T[]) => Promise<R>
export type VoidFunction = () => void
export type AsyncVoidFunction = () => Promise<void>

// Типы для работы с событиями
export type EventHandler<T = any> = (event: T) => void
export type AsyncEventHandler<T = any> = (event: T) => Promise<void>

// Типы для работы с формами
export type FormData = Record<string, any>
export type FormErrors = Record<string, string | string[]>

// Типы для работы с состояниями
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'
export type AsyncState<T> = {
  data: T | null
  loading: boolean
  error: string | null
}

// Типы для работы с ID
export type ID = string | number
export type UUID = string
export type Timestamp = string | number

// Типы для работы с URL
export type URL = string
export type Route = string
export type QueryParams = Record<string, string | number | boolean>

// Типы для работы с файлами
export type FileType = 'image' | 'video' | 'audio' | 'document' | 'archive' | 'other'
export type MimeType = string

// Типы для работы с датами
export type DateString = string
export type DateTimeString = string
export type TimeString = string

// Типы для работы с локализацией
export type Locale = string
export type Language = string
export type Currency = string

// Типы для работы с разрешениями
export type Permission = string
export type Role = string

// Типы для работы с темами
export type Theme = 'light' | 'dark' | 'auto'
export type ColorScheme = 'light' | 'dark'

// Типы для работы с устройствами
export type DeviceType = 'mobile' | 'tablet' | 'desktop'
export type Platform = 'ios' | 'android' | 'web' | 'desktop'

// Типы для работы с размерами
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

// Типы для работы с цветами
export type Color = string
export type HexColor = `#${string}`
export type RGBColor = `rgb(${number}, ${number}, ${number})`
export type RGBAColor = `rgba(${number}, ${number}, ${number}, ${number})`

// Типы для работы с анимациями
export type AnimationType = 'fade' | 'slide' | 'scale' | 'rotate' | 'bounce'
export type AnimationDirection = 'up' | 'down' | 'left' | 'right' | 'in' | 'out'

// Типы для работы с валидацией
export type ValidationRule<T = any> = (value: T) => boolean | string
export type ValidationRules<T = any> = Record<keyof T, ValidationRule<T[keyof T]>[]>

// Типы для работы с конфигурацией
export type ConfigValue = string | number | boolean | object | null
export type Config = Record<string, ConfigValue>

// Типы для работы с кешем
export type CacheKey = string
export type CacheValue = any
export type CacheTTL = number

// Типы для работы с логами
export type LogLevel = 'debug' | 'info' | 'warn' | 'error'
export type LogMessage = string
export type LogContext = Record<string, any>
