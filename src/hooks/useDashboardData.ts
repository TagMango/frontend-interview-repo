import { useState, useEffect } from 'react'
import type { Subscriber, ActivityItem, FilterState } from '../types'
import { fetchSubscribers, fetchActivity } from '../api/mockApi'

export function useDashboardData(filters: FilterState) {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [activity, setActivity] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // BUG 3: No cleanup function — if filters change before the previous fetch resolves,
  // the stale response will still call setSubscribers when it eventually settles,
  // overwriting the result from the newer (correct) fetch.
  useEffect(() => {
    setLoading(true)
    setError(null)

    fetchSubscribers(filters)
      .then(data => {
        setSubscribers(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load subscribers. Please try again.')
        setLoading(false)
      })
  }, [filters])

  useEffect(() => {
    fetchActivity().then(setActivity)
  }, [])

  return { subscribers, activity, loading, error }
}
