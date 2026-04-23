import type { Subscriber, ActivityItem, FilterState } from '../types'

const COUNTRIES = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Germany', 'Singapore']
const PLANS: Subscriber['plan'][] = ['basic', 'pro', 'enterprise']
const STATUSES: Subscriber['status'][] = ['active', 'active', 'active', 'churned', 'paused']
const PLAN_FEES = { basic: 499, pro: 999, enterprise: 2499 }

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateSubscriber(index: number): Subscriber {
  const plan = randomFrom(PLANS)
  const joinedDaysAgo = Math.floor(Math.random() * 365)
  const joinedAt = new Date(Date.now() - joinedDaysAgo * 86400000).toISOString()
  const lastActiveDaysAgo = Math.floor(Math.random() * joinedDaysAgo)
  const lastActive = new Date(Date.now() - lastActiveDaysAgo * 86400000).toISOString()

  return {
    id: `sub_${String(index).padStart(4, '0')}`,
    name: SUBSCRIBER_NAMES[index % SUBSCRIBER_NAMES.length],
    email: `user${index}@example.com`,
    plan,
    status: randomFrom(STATUSES),
    monthlyFee: PLAN_FEES[plan],
    joinedAt,
    lastActive,
    country: randomFrom(COUNTRIES),
  }
}

const SUBSCRIBER_NAMES = [
  'Aarav Shah', 'Priya Nair', 'Rohit Menon', 'Sneha Pillai', 'Karan Mehta',
  'Ananya Iyer', 'Vikram Bose', 'Deepika Rao', 'Arjun Kulkarni', 'Meera Joshi',
  'Siddharth Gupta', 'Pooja Sharma', 'Nikhil Verma', 'Divya Reddy', 'Aditya Kumar',
  'Shruti Patel', 'Rahul Singh', 'Nisha Desai', 'Amit Malhotra', 'Kavya Nambiar',
  'Tarun Bajaj', 'Ishaan Chaudhary', 'Riya Kapoor', 'Manish Tiwari', 'Aisha Khan',
  'Yash Pandey', 'Ritika Saxena', 'Gaurav Srivastava', 'Swati Dubey', 'Varun Agarwal',
  'Bhavna Choudhury', 'Harish Bhatt', 'Simran Dhaliwal', 'Kunal Jain', 'Trisha Mukherjee',
  'Abhinav Chopra', 'Lavanya Krishnan', 'Dev Oberoi', 'Pallavi Ghosh', 'Rajesh Nanda',
  'Soumya Das', 'Mohit Arora', 'Chitra Venkatesan', 'Alok Mishra', 'Neha Tandon',
  'Pranav Hegde', 'Sunita Yadav',
]

// Seeded list of 47 subscribers so pagination bug is always reproducible
export const ALL_SUBSCRIBERS: Subscriber[] = Array.from({ length: 47 }, (_, i) =>
  generateSubscriber(i)
)

export const ACTIVITY_FEED: ActivityItem[] = [
  { id: 'act_001', type: 'new_subscriber', subscriberName: 'Aarav Shah', timestamp: new Date(Date.now() - 3600000).toISOString(), details: 'Subscribed to Pro plan' },
  { id: 'act_002', type: 'upgrade', subscriberName: 'Priya Nair', timestamp: new Date(Date.now() - 7200000).toISOString(), details: 'Upgraded from Basic to Enterprise' },
  { id: 'act_003', type: 'churn', subscriberName: 'Rohit Menon', timestamp: new Date(Date.now() - 10800000).toISOString(), details: 'Cancelled subscription' },
  { id: 'act_004', type: 'new_subscriber', subscriberName: 'Sneha Pillai', timestamp: new Date(Date.now() - 14400000).toISOString(), details: 'Subscribed to Basic plan' },
  { id: 'act_005', type: 'downgrade', subscriberName: 'Karan Mehta', timestamp: new Date(Date.now() - 18000000).toISOString(), details: 'Downgraded from Pro to Basic' },
  { id: 'act_006', type: 'new_subscriber', subscriberName: 'Ananya Iyer', timestamp: new Date(Date.now() - 21600000).toISOString(), details: 'Subscribed to Enterprise plan' },
  { id: 'act_007', type: 'upgrade', subscriberName: 'Vikram Bose', timestamp: new Date(Date.now() - 25200000).toISOString(), details: 'Upgraded from Basic to Pro' },
  { id: 'act_008', type: 'churn', subscriberName: 'Deepika Rao', timestamp: new Date(Date.now() - 28800000).toISOString(), details: 'Cancelled subscription' },
]

function applyFilters(subscribers: Subscriber[], filters: FilterState): Subscriber[] {
  let result = [...subscribers]

  if (filters.status !== 'all') {
    result = result.filter(s => s.status === filters.status)
  }
  if (filters.plan !== 'all') {
    result = result.filter(s => s.plan === filters.plan)
  }
  if (filters.searchQuery.trim()) {
    const q = filters.searchQuery.toLowerCase()
    result = result.filter(s =>
      s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    )
  }
  if (filters.dateRange !== 'all') {
    const days = { '7d': 7, '30d': 30, '90d': 90 }[filters.dateRange]
    const cutoff = new Date(Date.now() - days * 86400000).toISOString()
    result = result.filter(s => s.joinedAt >= cutoff)
  }

  return result
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export async function fetchSubscribers(filters: FilterState): Promise<Subscriber[]> {
  await delay(300 + Math.random() * 400)
  return applyFilters(ALL_SUBSCRIBERS, filters)
}

export async function fetchActivity(): Promise<ActivityItem[]> {
  await delay(200)
  return ACTIVITY_FEED
}
