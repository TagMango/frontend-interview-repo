import React, { createContext, useContext, useState } from 'react'
import type { FilterState, SortColumn, SortOrder } from '../types'

interface DashboardContextValue {
  // filters
  filters: FilterState
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>

  // sort
  sortColumn: SortColumn
  setSortColumn: React.Dispatch<React.SetStateAction<SortColumn>>
  sortOrder: SortOrder
  setSortOrder: React.Dispatch<React.SetStateAction<SortOrder>>

  // pagination
  currentPage: number
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>

  // ui state
  selectedSubscriberId: string | null
  setSelectedSubscriberId: React.Dispatch<React.SetStateAction<string | null>>
  sidebarOpen: boolean
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const DashboardContext = createContext<DashboardContextValue | null>(null)

// BUG 5: All state lives in a single context value object. Every state update —
// including typing one character in the search box — causes every context consumer
// to re-render, even components that only care about sort or pagination state.
export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    plan: 'all',
    dateRange: 'all',
    searchQuery: '',
  })
  const [sortColumn, setSortColumn] = useState<SortColumn>('joinedAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedSubscriberId, setSelectedSubscriberId] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const value: DashboardContextValue = {
    filters,
    setFilters,
    sortColumn,
    setSortColumn,
    sortOrder,
    setSortOrder,
    currentPage,
    setCurrentPage,
    selectedSubscriberId,
    setSelectedSubscriberId,
    sidebarOpen,
    setSidebarOpen,
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboardContext() {
  const ctx = useContext(DashboardContext)
  if (!ctx) throw new Error('useDashboardContext must be used inside DashboardProvider')
  return ctx
}
