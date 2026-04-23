interface StatsCardProps {
  title: string
  value: string
  subtitle?: string
  trend?: { value: number; label: string }
  color?: 'blue' | 'green' | 'red' | 'purple'
}

const colorMap = {
  blue: { bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' },
  green: { bg: '#f0fdf4', border: '#bbf7d0', text: '#15803d' },
  red: { bg: '#fef2f2', border: '#fecaca', text: '#dc2626' },
  purple: { bg: '#faf5ff', border: '#e9d5ff', text: '#7c3aed' },
}

export function StatsCard({ title, value, subtitle, trend, color = 'blue' }: StatsCardProps) {
  const colors = colorMap[color]

  return (
    <div style={{
      background: colors.bg,
      border: `1px solid ${colors.border}`,
      borderRadius: 12,
      padding: '20px 24px',
      minWidth: 180,
      flex: 1,
    }}>
      <p style={{ margin: 0, fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{title}</p>
      <p style={{ margin: '8px 0 0', fontSize: 28, fontWeight: 700, color: colors.text }}>{value}</p>
      {subtitle && (
        <p style={{ margin: '4px 0 0', fontSize: 12, color: '#9ca3af' }}>{subtitle}</p>
      )}
      {trend && (
        <p style={{ margin: '6px 0 0', fontSize: 12, color: trend.value >= 0 ? '#16a34a' : '#dc2626' }}>
          {trend.value >= 0 ? '▲' : '▼'} {Math.abs(trend.value)}% {trend.label}
        </p>
      )}
    </div>
  )
}
