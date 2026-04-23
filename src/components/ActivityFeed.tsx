import type { ActivityItem } from '../types'
import { formatRelativeTime } from '../utils/formatters'

interface ActivityFeedProps {
  items: ActivityItem[]
}

const TYPE_CONFIG = {
  new_subscriber: { label: 'New subscriber', color: '#16a34a', icon: '＋' },
  upgrade: { label: 'Upgraded', color: '#2563eb', icon: '↑' },
  downgrade: { label: 'Downgraded', color: '#d97706', icon: '↓' },
  churn: { label: 'Churned', color: '#dc2626', icon: '✕' },
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 12,
      padding: 20,
      height: 'fit-content',
    }}>
      <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#111827' }}>
        Recent Activity
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map(item => {
          const config = TYPE_CONFIG[item.type]
          return (
            <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: config.color + '20',
                color: config.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 700,
                flexShrink: 0,
              }}>
                {config.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#111827' }}>
                  {item.subscriberName}
                </p>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: '#6b7280' }}>
                  {item.details}
                </p>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#9ca3af' }}>
                  {formatRelativeTime(item.timestamp)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
