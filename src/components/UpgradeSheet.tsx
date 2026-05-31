import { BrandButton } from './ui'
import { useUserStore } from '@/store/userStore'

const MEMBER_PERKS = [
  '全部模板无限使用',
  '无限项目 · 无限镜头',
  'AI 文本转分镜不限次',
  '导出拍摄清单 / 无水印',
  '高级字幕样式 + 声桥工具',
  '高级技法视频',
]

/** 升级会员弹层（PRD 16.2） */
export function UpgradeSheet({
  open,
  reason,
  onClose,
}: {
  open: boolean
  reason?: string
  onClose: () => void
}) {
  const upgrade = useUserStore((s) => s.upgrade)
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[480px] glass rounded-t-3xl p-5 pb-safe fade-up"
        onClick={(e) => e.stopPropagation()}
        style={{ borderTop: '1px solid rgba(53,224,212,0.4)' }}
      >
        <div className="w-10 h-1 rounded-full bg-[var(--color-line)] mx-auto mb-4" />
        <h2 className="text-lg font-extrabold text-center">
          升级 <span className="text-gradient">HW 会员</span>
        </h2>
        {reason && (
          <p className="text-xs text-[var(--color-text-soft)] text-center mt-1">
            {reason}
          </p>
        )}

        <div className="space-y-2 mt-4">
          {MEMBER_PERKS.map((p) => (
            <div key={p} className="flex items-center gap-2 text-sm">
              <span className="text-[var(--color-brand)]">✓</span>
              <span className="text-[var(--color-text-soft)]">{p}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-2.5">
          <BrandButton
            className="w-full"
            onClick={() => {
              upgrade()
              onClose()
            }}
          >
            立即升级（演示版直接解锁）
          </BrandButton>
          <button
            onClick={onClose}
            className="w-full text-xs text-[var(--color-text-dim)] py-2"
          >
            暂不升级
          </button>
        </div>
      </div>
    </div>
  )
}
