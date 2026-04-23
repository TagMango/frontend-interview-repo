import { useEffect, useState } from 'react'
import { StatsCard } from './StatsCard'
import { FilterBar } from './FilterBar'
import { SubscriberTable } from './SubscriberTable'
import { ActivityFeed } from './ActivityFeed'
import { useDashboardContext } from '../context/DashboardContext'
import { useDashboardData } from '../hooks/useDashboardData'
import { useFilters } from '../hooks/useFilters'
import { usePagination } from '../hooks/usePagination'
import { buildStats } from '../utils/calculations'
import { formatCurrency } from '../utils/formatters'
import type { Subscriber } from '../types'

// Architectural smell: this detail panel should be its own component
function SubscriberDetailPanel({
  subscriber,
  onClose,
}: {
  subscriber: Subscriber
  onClose: () => void
}) {
  const { setFilters } = useDashboardContext()

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: 360,
      background: '#fff',
      boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
      padding: 24,
      zIndex: 100,
      overflowY: 'auto',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Subscriber Details</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#6b7280' }}>✕</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#111827' }}>{subscriber.name}</p>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6b7280' }}>{subscriber.email}</p>
        </div>

        {[
          { label: 'Plan', value: subscriber.plan },
          { label: 'Status', value: subscriber.status },
          { label: 'Monthly Fee', value: formatCurrency(subscriber.monthlyFee) },
          { label: 'Country', value: subscriber.country },
          { label: 'Joined', value: new Date(subscriber.joinedAt).toLocaleDateString('en-IN') },
          { label: 'Last Active', value: new Date(subscriber.lastActive).toLocaleDateString('en-IN') },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f3f4f6' }}>
            <span style={{ fontSize: 13, color: '#6b7280' }}>{label}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#111827', textTransform: 'capitalize' }}>{value}</span>
          </div>
        ))}

        {/* Architectural smell: filter logic inside detail panel — wrong layer of abstraction */}
        <button
          onClick={() => {
            setFilters(prev => ({ ...prev, plan: subscriber.plan }))
            onClose()
          }}
          style={{
            marginTop: 8,
            padding: '10px 16px',
            background: '#2563eb',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          View all {subscriber.plan} subscribers
        </button>
      </div>
    </div>
  )
}

export function Dashboard() {
  const {
    filters,
    selectedSubscriberId,
    setSelectedSubscriberId,
  } = useDashboardContext()

  const { subscribers, activity, loading, error } = useDashboardData(filters)
  const { filters: filterState, updateFilter, sortColumn, sortOrder, handleSort, sortedAndFiltered } = useFilters(subscribers)
  const pagination = usePagination(sortedAndFiltered)

  // Architectural smell: stats recomputed on every render inside the component
  // instead of being memoized or computed in a hook
  const stats = buildStats(subscribers)

  // Architectural smell: local UI state that duplicates what's already in context
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true)

  // Architectural smell: useEffect just to sync two pieces of state that should be unified
  useEffect(() => {
    pagination.goToPage(1)
  }, [filterState])

  const selectedSubscriber = selectedSubscriberId
    ? subscribers.find(s => s.id === selectedSubscriberId) ?? null
    : null

  if (error) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div style={{ textAlign: 'center', color: '#dc2626' }}>
          <p style={{ fontSize: 16 }}>{error}</p>
          <button onClick={() => window.location.reload()} style={{ marginTop: 12, padding: '8px 16px', borderRadius: 8, border: '1px solid #dc2626', color: '#dc2626', background: 'none', cursor: 'pointer' }}>
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>

        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: '#111827' }}>Creator Dashboard</h1>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#6b7280' }}>
            Track your subscriber growth and revenue
          </p>
        </div>

        {/* Welcome banner — prop drilling for dismiss callback 3 levels down (currently 1, but pattern is wrong) */}
        {showWelcomeBanner && (
          <div style={{
            background: '#eff6ff',
            border: '1px solid #bfdbfe',
            borderRadius: 10,
            padding: '12px 16px',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <p style={{ margin: 0, fontSize: 13, color: '#1d4ed8' }}>
              Welcome back! You have <strong>{stats.newThisMonth}</strong> new subscriber{stats.newThisMonth !== 1 ? 's' : ''} this month.
            </p>
            <button
              onClick={() => setShowWelcomeBanner(false)}
              style={{ background: 'none', border: 'none', color: '#93c5fd', cursor: 'pointer', fontSize: 16 }}
            >
              ✕
            </button>
          </div>
        )}

        {/* Stats row */}
        {loading ? (
          <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{ flex: 1, height: 100, background: '#e5e7eb', borderRadius: 12, animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
            <StatsCard
              title="Monthly Recurring Revenue"
              value={formatCurrency(stats.mrr)}
              subtitle="Active subscribers only"
              color="blue"
            />
            <StatsCard
              title="Total Subscribers"
              value={String(stats.totalSubscribers)}
              color="purple"
            />
            <StatsCard
              title="Active Subscribers"
              value={String(stats.activeSubscribers)}
              color="green"
            />
            <StatsCard
              title="Churn Rate"
              value={`${stats.churnRate}%`}
              color="red"
            />
            <StatsCard
              title="New This Month"
              value={String(stats.newThisMonth)}
              color="green"
            />
          </div>
        )}

        {/* Main content grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, alignItems: 'start' }}>
          <div>
            <FilterBar
              filters={filterState}
              onFilterChange={updateFilter}
              totalResults={sortedAndFiltered.length}
            />

            {loading ? (
              <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#9ca3af' }}>Loading subscribers...</p>
              </div>
            ) : (
              <SubscriberTable
                subscribers={pagination.paginatedItems}
                sortColumn={sortColumn}
                sortOrder={sortOrder}
                onSort={handleSort}
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                startIndex={pagination.startIndex}
                endIndex={pagination.endIndex}
                totalItems={pagination.totalItems}
                onNextPage={pagination.nextPage}
                onPrevPage={pagination.prevPage}
                onGoToPage={pagination.goToPage}
                onSelectSubscriber={setSelectedSubscriberId}
                selectedId={selectedSubscriberId}
              />
            )}
          </div>

          <ActivityFeed items={activity} />
        </div>
      </div>

      {selectedSubscriber && (
        <SubscriberDetailPanel
          subscriber={selectedSubscriber}
          onClose={() => setSelectedSubscriberId(null)}
        />
      )}
    </div>
  )
}
