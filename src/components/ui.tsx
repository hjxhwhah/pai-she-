import type { ReactNode } from 'react'
import { cx } from '@/lib/utils'

// ===== 玻璃卡片 =====
export function GlassCard({
  children,
  className,
  glow,
  onClick,
}: {
  children: ReactNode
  className?: string
  glow?: boolean
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={cx(
        'glass rounded-2xl',
        glow && 'glow-edge',
        onClick && 'glass-hover cursor-pointer transition',
        className
      )}
    >
      {children}
    </div>
  )
}

// ===== 卡片头（图标 + 标题），对应参考图小卡标题 =====
export function CardHead({
  icon,
  title,
  right,
}: {
  icon: string
  title: string
  right?: ReactNode
}) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span
        className="flex items-center justify-center w-6 h-6 rounded-lg text-[13px]"
        style={{
          background: 'rgba(53,224,212,0.1)',
          border: '1px solid rgba(53,224,212,0.22)',
        }}
      >
        {icon}
      </span>
      <span className="text-sm font-semibold tracking-wide">{title}</span>
      {right && <span className="ml-auto">{right}</span>}
    </div>
  )
}

// ===== 标签 =====
export function Badge({
  children,
  tone = 'default',
  className,
}: {
  children: ReactNode
  tone?: 'default' | 'brand' | 'premium' | 'warn' | 'success'
  className?: string
}) {
  const tones: Record<string, string> = {
    default:
      'bg-[var(--color-surface-2)] text-[var(--color-text-soft)] border-[var(--color-line)]',
    brand: 'bg-[rgba(53,224,212,0.12)] text-[var(--color-brand)] border-[rgba(53,224,212,0.35)]',
    premium: 'bg-[rgba(255,200,60,0.12)] text-[#ffce4d] border-[rgba(255,200,60,0.35)]',
    warn: 'bg-[rgba(255,90,122,0.12)] text-[var(--color-accent)] border-[rgba(255,90,122,0.35)]',
    success: 'bg-[rgba(60,220,150,0.12)] text-[#46e0a0] border-[rgba(60,220,150,0.35)]',
  }
  return (
    <span
      className={cx(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border whitespace-nowrap',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

// ===== 区块标题 =====
export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string
  action?: string
  onAction?: () => void
}) {
  return (
    <div className="flex items-center justify-between mb-3 mt-6">
      <h2 className="text-base font-bold flex items-center gap-2">
        <span className="w-1 h-4 rounded-full bg-[var(--color-brand)] inline-block" />
        {title}
      </h2>
      {action && (
        <button
          onClick={onAction}
          className="text-xs text-[var(--color-text-soft)] active:text-[var(--color-brand)]"
        >
          {action} ›
        </button>
      )}
    </div>
  )
}

// ===== 主按钮 =====
export function BrandButton({
  children,
  onClick,
  className,
  disabled,
  type = 'button',
}: {
  children: ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit'
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx(
        'btn-brand rounded-xl px-4 py-3 text-sm transition disabled:opacity-40 disabled:shadow-none',
        className
      )}
    >
      {children}
    </button>
  )
}

// ===== 空状态 =====
export function EmptyState({
  emoji = '🎬',
  title,
  desc,
  action,
}: {
  emoji?: string
  title: string
  desc?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="text-4xl mb-3 opacity-80">{emoji}</div>
      <p className="text-sm font-medium text-[var(--color-text)]">{title}</p>
      {desc && (
        <p className="text-xs text-[var(--color-text-dim)] mt-1.5 max-w-[240px]">
          {desc}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

// ===== 进度条 =====
export function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-[var(--color-surface-2)] overflow-hidden">
      <div
        className="h-full rounded-full transition-all"
        style={{
          width: `${pct}%`,
          background:
            'linear-gradient(90deg, var(--color-brand), var(--color-brand-blue))',
        }}
      />
    </div>
  )
}

// ===== 信息行（参考图「优化建议/检测分析」行：图标+标题+青值+箭头） =====
export function InfoRow({
  icon,
  title,
  desc,
  value,
  chevron = true,
  onClick,
}: {
  icon: string
  title: string
  desc?: string
  value?: ReactNode
  chevron?: boolean
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={cx(
        'flex items-center gap-3 py-2.5',
        onClick && 'active:opacity-70'
      )}
    >
      <span
        className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm"
        style={{
          background: 'rgba(53,224,212,0.1)',
          border: '1px solid rgba(53,224,212,0.22)',
        }}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[var(--color-text)]">{title}</p>
        {desc && (
          <p className="text-[11px] text-[var(--color-text-dim)] mt-0.5 truncate">
            {desc}
          </p>
        )}
      </div>
      {value !== undefined && (
        <span className="text-xs text-value font-medium shrink-0">{value}</span>
      )}
      {chevron && (
        <span className="text-[var(--color-text-dim)] text-sm shrink-0">›</span>
      )}
    </div>
  )
}
