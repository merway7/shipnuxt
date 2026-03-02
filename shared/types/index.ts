export enum Plan {
  FREE = 'free',
  PRO = 'pro',
  BUSINESS = 'business',
}

export interface User {
  id: string
  name: string
  email: string
  emailVerified: boolean
  image?: string
  role: 'user' | 'admin'
  createdAt: string
  updatedAt: string
}

export interface Session {
  id: string
  userId: string
  token: string
  expiresAt: string
  ipAddress?: string
  userAgent?: string
  createdAt: string
  updatedAt: string
}

export interface Subscription {
  id: string
  userId: string
  stripeCustomerId: string
  stripeSubscriptionId: string
  plan: Plan
  status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  createdAt: string
  updatedAt: string
}

export interface UserWithSubscription extends User {
  subscription?: Subscription | null
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  perPage: number
}

export interface AdminStats {
  totalUsers: number
  activeSubscriptions: number
  mrr: number
  newUsersThisMonth: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
