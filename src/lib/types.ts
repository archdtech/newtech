export type FlowStep = 'welcome' | 'features' | 'dashboard' | 'item-detail' | 'ai-assistant'
export type PageType = 'welcome' | 'features' | 'dashboard' | 'item-detail' | 'ai-assistant'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  category: string
  brand: string
  inStock: boolean
  description: string
  images: string[]
  features: string[]
  specifications: Record<string, string>
}

export interface Category {
  id: number
  name: string
  icon: string
  count: number
}

export interface Review {
  id: number
  author: string
  rating: number
  date: string
  comment: string
}

export interface NavigationEntry {
  page: PageType
  timestamp: number
}

export interface FlowEntry {
  step: FlowStep
  timestamp: number
}