<template>
  <component 
    :is="iconComponent" 
    :class="iconClasses"
    :style="iconStyles"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { 
  // Outline иконки
  HomeIcon,
  UserIcon,
  PlayIcon,
  AcademicCapIcon,
  UsersIcon,
  CalendarIcon,
  DocumentTextIcon,
  HeartIcon,
  StarIcon,
  EyeIcon,
  EyeSlashIcon,
  PlusIcon,
  MinusIcon,
  XMarkIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  AdjustmentsHorizontalIcon,
  CogIcon,
  BellIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  BanknotesIcon,
  ChartBarIcon,
  ChartPieIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  // Solid иконки
  HomeIcon as HomeIconSolid,
  UserIcon as UserIconSolid,
  PlayIcon as PlayIconSolid,
  AcademicCapIcon as AcademicCapIconSolid,
  UsersIcon as UsersIconSolid,
  CalendarIcon as CalendarIconSolid,
  DocumentTextIcon as DocumentTextIconSolid,
  HeartIcon as HeartIconSolid,
  StarIcon as StarIconSolid,
  BellIcon as BellIconSolid,
  EnvelopeIcon as EnvelopeIconSolid,
  PhoneIcon as PhoneIconSolid,
  MapPinIcon as MapPinIconSolid,
  ClockIcon as ClockIconSolid,
  CurrencyDollarIcon as CurrencyDollarIconSolid,
  CreditCardIcon as CreditCardIconSolid,
  BanknotesIcon as BanknotesIconSolid,
  ChartBarIcon as ChartBarIconSolid,
  ChartPieIcon as ChartPieIconSolid
} from '@heroicons/vue/24/outline'
import { 
  HomeIcon as HomeIconSolid24,
  UserIcon as UserIconSolid24,
  PlayIcon as PlayIconSolid24,
  AcademicCapIcon as AcademicCapIconSolid24,
  UsersIcon as UsersIconSolid24,
  CalendarIcon as CalendarIconSolid24,
  DocumentTextIcon as DocumentTextIconSolid24,
  HeartIcon as HeartIconSolid24,
  StarIcon as StarIconSolid24,
  BellIcon as BellIconSolid24,
  EnvelopeIcon as EnvelopeIconSolid24,
  PhoneIcon as PhoneIconSolid24,
  MapPinIcon as MapPinIconSolid24,
  ClockIcon as ClockIconSolid24,
  CurrencyDollarIcon as CurrencyDollarIconSolid24,
  CreditCardIcon as CreditCardIconSolid24,
  BanknotesIcon as BanknotesIconSolid24,
  ChartBarIcon as ChartBarIconSolid24,
  ChartPieIcon as ChartPieIconSolid24
} from '@heroicons/vue/24/solid'

interface Props {
  name: string
  variant?: 'outline' | 'solid'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  color?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'outline',
  size: 'md',
  color: 'currentColor'
})

// Маппинг иконок
const iconMap = {
  // Outline иконки
  'home': HomeIcon,
  'user': UserIcon,
  'play': PlayIcon,
  'academic-cap': AcademicCapIcon,
  'users': UsersIcon,
  'calendar': CalendarIcon,
  'document-text': DocumentTextIcon,
  'heart': HeartIcon,
  'star': StarIcon,
  'eye': EyeIcon,
  'eye-slash': EyeSlashIcon,
  'plus': PlusIcon,
  'minus': MinusIcon,
  'x-mark': XMarkIcon,
  'check': CheckIcon,
  'exclamation-triangle': ExclamationTriangleIcon,
  'information-circle': InformationCircleIcon,
  'chevron-left': ChevronLeftIcon,
  'chevron-right': ChevronRightIcon,
  'chevron-up': ChevronUpIcon,
  'chevron-down': ChevronDownIcon,
  'magnifying-glass': MagnifyingGlassIcon,
  'funnel': FunnelIcon,
  'adjustments-horizontal': AdjustmentsHorizontalIcon,
  'cog': CogIcon,
  'bell': BellIcon,
  'envelope': EnvelopeIcon,
  'phone': PhoneIcon,
  'map-pin': MapPinIcon,
  'clock': ClockIcon,
  'currency-dollar': CurrencyDollarIcon,
  'credit-card': CreditCardIcon,
  'banknotes': BanknotesIcon,
  'chart-bar': ChartBarIcon,
  'chart-pie': ChartPieIcon,
  'arrow-up': ArrowUpIcon,
  'arrow-down': ArrowDownIcon,
  'arrow-left': ArrowLeftIcon,
  'arrow-right': ArrowRightIcon,
  'arrow-path': ArrowPathIcon,
  'arrow-uturn-left': ArrowUturnLeftIcon,
  'arrow-uturn-right': ArrowUturnRightIcon,
  
  // Solid иконки
  'home-solid': HomeIconSolid,
  'user-solid': UserIconSolid,
  'play-solid': PlayIconSolid,
  'academic-cap-solid': AcademicCapIconSolid,
  'users-solid': UsersIconSolid,
  'calendar-solid': CalendarIconSolid,
  'document-text-solid': DocumentTextIconSolid,
  'heart-solid': HeartIconSolid,
  'star-solid': StarIconSolid,
  'bell-solid': BellIconSolid,
  'envelope-solid': EnvelopeIconSolid,
  'phone-solid': PhoneIconSolid,
  'map-pin-solid': MapPinIconSolid,
  'clock-solid': ClockIconSolid,
  'currency-dollar-solid': CurrencyDollarIconSolid,
  'credit-card-solid': CreditCardIconSolid,
  'banknotes-solid': BanknotesIconSolid,
  'chart-bar-solid': ChartBarIconSolid,
  'chart-pie-solid': ChartPieIconSolid
}

// Размеры иконок
const sizeMap = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
  '2xl': 'w-12 h-12'
}

// Вычисляемые свойства
const iconComponent = computed(() => {
  const iconName = props.variant === 'solid' ? `${props.name}-solid` : props.name
  return iconMap[iconName as keyof typeof iconMap] || HomeIcon
})

const iconClasses = computed(() => {
  const baseClasses = sizeMap[props.size]
  const customClasses = props.class || ''
  return `${baseClasses} ${customClasses}`.trim()
})

const iconStyles = computed(() => ({
  color: props.color
}))
</script>
