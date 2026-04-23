export type SubscriptionPlan = 'basic' | 'pro' | 'enterprise'
export type SubscriberStatus = 'active' | 'churned' | 'paused'
export type SortOrder = 'asc' | 'desc'
export type SortColumn = 'name' | 'plan' | 'monthlyFee' | 'joinedAt' | 'status'
export type DateRange = '7d' | '30d' | '90d' | 'all'

export interface Subscriber {
  id: string
  name: string
  email: string
  plan: SubscriptionPlan
  status: SubscriberStatus
  monthlyFee: number // already includes platform cut — do not add separately
  joinedAt: string
  lastActive: string
  country: string
}

export interface DashboardStats {
  mrr: number
  totalSubscribers: number
  activeSubscribers: number
  churnRate: number
  newThisMonth: number
}

export interface ActivityItem {
  id: string
  type: 'new_subscriber' | 'churn' | 'upgrade' | 'downgrade'
  subscriberName: string
  timestamp: string
  details: string
}

export interface FilterState {
  status: SubscriberStatus | 'all'
  plan: SubscriptionPlan | 'all'
  dateRange: DateRange
  searchQuery: string
}
