import { cx } from '@/lib/utils'

type MediaKind = 'image' | 'video'

interface MediaPlaceholderProps {
  /** 真实素材地址，提供后直接展示 */
  src?: string
  kind?: MediaKind
  /** 占位说明，例如「咖啡店探店封面」 */
  label?: string
  /** 宽高比，例如 '9/16' '16/9' '1/1' */
  ratio?: string
  className?: string
  rounded?: boolean
}

/**
 * 统一的图片/视频占位组件。
 * - 有 src 时展示真实素材
 * - 无 src 时展示「待提供」占位，提醒需要补充图片/视频
 */
export function MediaPlaceholder({
  src,
  kind = 'image',
  label,
  ratio = '16/9',
  className,
  rounded = true,
}: MediaPlaceholderProps) {
  const radius = rounded ? 'rounded-2xl' : ''

  if (src) {
    return kind === 'video' ? (
      <video
        src={src}
        className={cx('w-full h-full object-cover', radius, className)}
        style={{ aspectRatio: ratio }}
        controls
        playsInline
      />
    ) : (
      <img
        src={src}
        alt={label ?? ''}
        className={cx('w-full h-full object-cover', radius, className)}
        style={{ aspectRatio: ratio }}
      />
    )
  }

  return (
    <div
      className={cx(
        'relative flex flex-col items-center justify-center gap-1.5 overflow-hidden',
        'border border-dashed border-[var(--color-line)]',
        radius,
        className
      )}
      style={{
        aspectRatio: ratio,
        background:
          'linear-gradient(160deg, rgba(255,255,255,0.04), rgba(0,0,0,0.25))',
      }}
    >
      {/* 网格背景 */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <span className="text-2xl opacity-80">
        {kind === 'video' ? '🎬' : '🖼️'}
      </span>
      <span className="relative text-[11px] text-[var(--color-text-soft)] px-2 text-center leading-tight">
        {kind === 'video' ? '示范视频' : '示例图片'}
        {label ? ` · ${label}` : ''}
      </span>
      <span className="relative text-[10px] text-[var(--color-brand)] opacity-70">
        待提供素材
      </span>
    </div>
  )
}
