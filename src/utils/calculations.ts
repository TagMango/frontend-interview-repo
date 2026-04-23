import type { Subscriber, DashboardStats } from '../types'

const PLATFORM_FEE_RATE = 0.1

// BUG 1: monthlyFee already includes the platform cut (see Subscriber type comment).
// Adding PLATFORM_FEE_RATE on top inflates MRR by ~10%.
export function calculateMRR(subscribers: Subscriber[]): number {
  const active = subscribers.filter(s => s.status === 'active')
  return active.reduce((sum, s) => {
    const platformFee = s.monthlyFee * PLATFORM_FEE_RATE
    return sum + s.monthlyFee + platformFee
  }, 0)
}

export function calculateChurnRate(subscribers: Subscriber[]): number {
  if (subscribers.length === 0) return 0
  const churned = subscribers.filter(s => s.status === 'churned').length
  return parseFloat(((churned / subscribers.length) * 100).toFixed(1))
}

export function calculateNewThisMonth(subscribers: Subscriber[]): number {
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)
  return subscribers.filter(s => new Date(s.joinedAt) >= startOfMonth).length
}

export function buildStats(subscribers: Subscriber[]): DashboardStats {
  return {
    mrr: calculateMRR(subscribers),
    totalSubscribers: subscribers.length,
    activeSubscribers: subscribers.filter(s => s.status === 'active').length,
    churnRate: calculateChurnRate(subscribers),
    newThisMonth: calculateNewThisMonth(subscribers),
  }
}
