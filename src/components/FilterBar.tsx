import React from 'react'
import type { FilterState, SubscriberStatus, SubscriptionPlan, DateRange } from '../types'

interface FilterBarProps {
  filters: FilterState
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  totalResults: number
}

const inputStyle: React.CSSProperties = {
  padding: '8px 12px',
  border: '1px solid #d1d5db',
  borderRadius: 8,
  fontSize: 13,
  background: '#fff',
  color: '#111827',
  cursor: 'pointer',
}

export function FilterBar({ filters, onFilterChange, totalResults }: FilterBarProps) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={filters.searchQuery}
        onChange={e => onFilterChange('searchQuery', e.target.value)}
        style={{ ...inputStyle, width: 240, cursor: 'text' }}
      />

      <select
        value={filters.status}
        onChange={e => onFilterChange('status', e.target.value as SubscriberStatus | 'all')}
        style={inputStyle}
      >
        <option value="all">All Statuses</option>
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="churned">Churned</option>
      </select>

      <select
        value={filters.plan}
        onChange={e => onFilterChange('plan', e.target.value as SubscriptionPlan | 'all')}
        style={inputStyle}
      >
        <option value="all">All Plans</option>
        <option value="basic">Basic</option>
        <option value="pro">Pro</option>
        <option value="enterprise">Enterprise</option>
      </select>

      <select
        value={filters.dateRange}
        onChange={e => onFilterChange('dateRange', e.target.value as DateRange)}
        style={inputStyle}
      >
        <option value="all">All Time</option>
        <option value="7d">Last 7 days</option>
        <option value="30d">Last 30 days</option>
        <option value="90d">Last 90 days</option>
      </select>

      <span style={{ fontSize: 13, color: '#6b7280', marginLeft: 'auto' }}>
        {totalResults} result{totalResults !== 1 ? 's' : ''}
      </span>
    </div>
  )
}
