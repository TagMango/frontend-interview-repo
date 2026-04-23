import type { Subscriber, SortColumn, SortOrder } from '../types'
import { formatCurrency, formatDate, formatPlanLabel } from '../utils/formatters'

interface SubscriberTableProps {
  subscribers: Subscriber[]
  sortColumn: SortColumn
  sortOrder: SortOrder
  onSort: (column: SortColumn) => void
  currentPage: number
  totalPages: number
  startIndex: number
  endIndex: number
  totalItems: number
  onNextPage: () => void
  onPrevPage: () => void
  onGoToPage: (page: number) => void
  onSelectSubscriber: (id: string) => void
  selectedId: string | null
}

const STATUS_COLORS = {
  active: { bg: '#dcfce7', text: '#166534' },
  paused: { bg: '#fef9c3', text: '#854d0e' },
  churned: { bg: '#fee2e2', text: '#991b1b' },
}

const COLUMNS: { key: SortColumn; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'plan', label: 'Plan' },
  { key: 'monthlyFee', label: 'Monthly Fee' },
  { key: 'status', label: 'Status' },
  { key: 'joinedAt', label: 'Joined' },
]

export function SubscriberTable({
  subscribers,
  sortColumn,
  sortOrder,
  onSort,
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  onNextPage,
  onPrevPage,
  onGoToPage,
  onSelectSubscriber,
  selectedId,
}: SubscriberTableProps) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                onClick={() => onSort(col.key)}
                style={{
                  padding: '12px 16px',
                  textAlign: 'left',
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#374151',
                  cursor: 'pointer',
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {col.label}
                {sortColumn === col.key && (
                  <span style={{ marginLeft: 4 }}>{sortOrder === 'asc' ? '↑' : '↓'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {subscribers.map((sub, i) => {
            const statusColor = STATUS_COLORS[sub.status]
            const isSelected = sub.id === selectedId
            return (
              <tr
                key={sub.id}
                onClick={() => onSelectSubscriber(sub.id)}
                style={{
                  borderBottom: '1px solid #f3f4f6',
                  background: isSelected ? '#eff6ff' : i % 2 === 0 ? '#fff' : '#fafafa',
                  cursor: 'pointer',
                  transition: 'background 0.1s',
                }}
              >
                <td style={{ padding: '12px 16px' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: '#111827' }}>{sub.name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: '#9ca3af' }}>{sub.email}</p>
                  </div>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: '#374151' }}>
                  {formatPlanLabel(sub.plan)}
                </td>
                <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500, color: '#111827' }}>
                  {formatCurrency(sub.monthlyFee)}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 600,
                    background: statusColor.bg,
                    color: statusColor.text,
                    textTransform: 'capitalize',
                  }}>
                    {sub.status}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', fontSize: 13, color: '#6b7280' }}>
                  {formatDate(sub.joinedAt)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderTop: '1px solid #e5e7eb',
        background: '#f9fafb',
      }}>
        <span style={{ fontSize: 13, color: '#6b7280' }}>
          Showing {startIndex}–{endIndex} of {totalItems} subscribers
        </span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            onClick={onPrevPage}
            disabled={currentPage === 1}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              border: '1px solid #d1d5db',
              background: currentPage === 1 ? '#f3f4f6' : '#fff',
              color: currentPage === 1 ? '#9ca3af' : '#374151',
              cursor: currentPage === 1 ? 'default' : 'pointer',
              fontSize: 13,
            }}
          >
            ← Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => onGoToPage(page)}
              style={{
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid #d1d5db',
                background: currentPage === page ? '#2563eb' : '#fff',
                color: currentPage === page ? '#fff' : '#374151',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: currentPage === page ? 600 : 400,
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={onNextPage}
            disabled={currentPage === totalPages}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              border: '1px solid #d1d5db',
              background: currentPage === totalPages ? '#f3f4f6' : '#fff',
              color: currentPage === totalPages ? '#9ca3af' : '#374151',
              cursor: currentPage === totalPages ? 'default' : 'pointer',
              fontSize: 13,
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
