import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, GlassCard, ProgressBar } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'
import { SHOT_SIZE_LABEL, MOVEMENT_LABEL } from '@/constants/labels'
import { checkMissingShots } from '@/lib/missingShots'
import { progressPct } from '@/lib/utils'
import type { ShotStatus } from '@/types'

const RETAKE_REASONS = ['需重拍', '缺素材', '声音问题', '光线问题', '构图问题']

export function ShotListPage() {
  const { id } = useParams()
  const project = useProjectStore((s) => s.projects.find((p) => p.id === id))
  const setShotStatus = useProjectStore((s) => s.setShotStatus)
  const [menuShot, setMenuShot] = useState<string | null>(null)

  if (!project) {
    return (
      <div>
        <TopBar title="拍摄清单" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          项目不存在
        </p>
      </div>
    )
  }

  const pct = progressPct(project.completed_shot_count, project.shot_count)
  const missing = checkMissingShots(project)

  const toggle = (shotId: string, current: ShotStatus) => {
    setShotStatus(project.id, shotId, current === 'done' ? 'todo' : 'done')
  }

  return (
    <div className="pb-6">
      <TopBar title="拍摄清单" />

      {/* 进度条固定 */}
      <div className="sticky top-12 z-20 glass border-b border-[var(--color-line)] px-4 py-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium">{project.project_name}</span>
          <span className="text-xs text-[var(--color-brand)] font-bold">
            {project.completed_shot_count}/{project.shot_count}
          </span>
        </div>
        <ProgressBar pct={pct} />
      </div>

      <div className="px-4 pt-3 fade-up">
        {/* 缺镜头提醒（PRD 9.4） */}
        {missing.length > 0 && (
          <GlassCard className="p-3.5 mb-3 border-[rgba(255,90,122,0.3)]">
            <p className="text-xs font-semibold text-[var(--color-accent)] mb-2">
              ⚠️ 可能缺少这些镜头类型
            </p>
            <div className="flex flex-wrap gap-1.5">
              {missing.map((m) => (
                <Badge key={m} tone="warn">
                  {m}
                </Badge>
              ))}
            </div>
            <p className="text-[10px] text-[var(--color-text-dim)] mt-2">
              基于「{project.project_type}」类项目的常见结构提醒，可按需补拍
            </p>
          </GlassCard>
        )}

        {/* 镜头清单 */}
        <div className="space-y-2.5">
          {project.shots.map((s) => {
            const done = s.status === 'done'
            const retake = s.status === 'retake'
            const tip =
              s.shooting_note ||
              [
                s.shot_size && SHOT_SIZE_LABEL[s.shot_size],
                s.movement && MOVEMENT_LABEL[s.movement],
              ]
                .filter(Boolean)
                .join(' · ') ||
              s.shot_description

            return (
              <div key={s.id} className="relative">
                <GlassCard
                  className={`p-2.5 flex items-center gap-3 transition ${
                    done ? 'opacity-60' : ''
                  } ${retake ? 'border-[rgba(255,90,122,0.4)]' : ''}`}
                >
                  {/* 复选框 */}
                  <button
                    onClick={() => toggle(s.id, s.status)}
                    className={`w-7 h-7 shrink-0 rounded-full border-2 flex items-center justify-center transition ${
                      done
                        ? 'btn-brand border-transparent'
                        : 'border-[var(--color-line)]'
                    }`}
                  >
                    {done && <span className="text-xs">✓</span>}
                  </button>

                  <MediaPlaceholder
                    kind="image"
                    ratio="1/1"
                    label={s.shot_title}
                    src={s.example_image_url}
                    className="w-11 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[var(--color-text-dim)]">
                        #{s.shot_number}
                      </span>
                      <p
                        className={`text-sm font-medium truncate ${
                          done ? 'line-through' : ''
                        }`}
                      >
                        {s.shot_title}
                      </p>
                    </div>
                    {tip && (
                      <p className="text-[11px] text-[var(--color-text-soft)] mt-0.5 line-clamp-1">
                        {tip}
                      </p>
                    )}
                    {retake && (
                      <Badge tone="warn" className="mt-1">
                        {s.shooting_note?.startsWith('重拍原因')
                          ? s.shooting_note.replace('重拍原因：', '')
                          : '需重拍'}
                      </Badge>
                    )}
                  </div>

                  {/* 长按/点击菜单 */}
                  <button
                    onClick={() =>
                      setMenuShot(menuShot === s.id ? null : s.id)
                    }
                    className="w-8 h-8 shrink-0 rounded-lg glass text-sm"
                  >
                    ⋯
                  </button>
                </GlassCard>

                {/* 状态菜单 */}
                {menuShot === s.id && (
                  <div className="absolute right-0 top-full mt-1 z-30 glass rounded-xl p-1.5 w-36 shadow-xl">
                    {RETAKE_REASONS.map((r) => (
                      <button
                        key={r}
                        onClick={() => {
                          setShotStatus(project.id, s.id, 'retake')
                          // 记录原因
                          const proj = useProjectStore
                            .getState()
                            .projects.find((p) => p.id === project.id)
                          const shot = proj?.shots.find((x) => x.id === s.id)
                          if (shot) {
                            useProjectStore.getState().updateShot(project.id, {
                              ...shot,
                              shooting_note: `重拍原因：${r}`,
                            })
                          }
                          setMenuShot(null)
                        }}
                        className="block w-full text-left px-3 py-2 text-xs rounded-lg active:bg-[var(--color-surface-2)]"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {project.completed_shot_count === project.shot_count &&
          project.shot_count > 0 && (
            <GlassCard className="p-4 mt-4 text-center" glow>
              <p className="text-2xl mb-1">🎉</p>
              <p className="text-sm font-semibold">全部镜头已拍完！</p>
              <p className="text-xs text-[var(--color-text-dim)] mt-1">
                可以回项目页导出拍摄清单或继续剪辑
              </p>
            </GlassCard>
          )}
      </div>
    </div>
  )
}
