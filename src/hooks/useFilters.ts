import { useState, useCallback, useMemo } from 'react'
import type { FilterState, SortColumn, SortOrder, Subscriber } from '../types'

const DEFAULT_FILTERS: FilterState = {
  status: 'all',
  plan: 'all',
  dateRange: 'all',
  searchQuery: '',
}

export function useFilters(subscribers: Subscriber[]) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [sortColumn, setSortColumn] = useState<SortColumn>('joinedAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }, [])

  // BUG 2: sortOrder is captured at the time this callback is created.
  // Since sortOrder is missing from the dependency array, toggling an already-selected
  // column reads a stale value and the sort order never actually flips.
  const handleSort = useCallback((column: SortColumn) => {
    if (column === sortColumn) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortOrder('asc')
    }
  }, [sortColumn]) // missing: sortOrder

  const sortedAndFiltered = useMemo(() => {
    let result = [...subscribers]

    return result.sort((a, b) => {
      const valA = a[sortColumn]
      const valB = b[sortColumn]

      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortOrder === 'asc' ? valA - valB : valB - valA
      }

      const strA = String(valA).toLowerCase()
      const strB = String(valB).toLowerCase()
      const cmp = strA.localeCompare(strB)
      return sortOrder === 'asc' ? cmp : -cmp
    })
  }, [subscribers, sortColumn, sortOrder])

  return {
    filters,
    updateFilter,
    sortColumn,
    sortOrder,
    handleSort,
    sortedAndFiltered,
  }
}
