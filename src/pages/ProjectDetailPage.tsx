import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { ShotCardItem } from '@/components/ShotCardItem'
import {
  Badge,
  BrandButton,
  EmptyState,
  GlassCard,
  ProgressBar,
} from '@/components/ui'
import { UpgradeSheet } from '@/components/UpgradeSheet'
import { useProjectStore } from '@/store/projectStore'
import { useUserStore, FREE_LIMITS } from '@/store/userStore'
import {
  PROJECT_TYPE_LABEL,
  PLATFORM_LABEL,
  PROJECT_STATUS_LABEL,
} from '@/constants/labels'
import { exportProjectText, downloadText } from '@/lib/export'
import { formatDuration, progressPct } from '@/lib/utils'

export function ProjectDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const project = useProjectStore((s) =>
    s.projects.find((p) => p.id === id)
  )
  const addShot = useProjectStore((s) => s.addShot)
  const reorderShots = useProjectStore((s) => s.reorderShots)
  const isMember = useUserStore((s) => s.isMember)
  const [showUpgrade, setShowUpgrade] = useState(false)

  if (!project) {
    return (
      <div>
        <TopBar title="项目详情" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          项目不存在
        </p>
      </div>
    )
  }

  const pct = progressPct(project.completed_shot_count, project.shot_count)

  const move = (index: number, dir: -1 | 1) => {
    const next = [...project.shots]
    const target = index + dir
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    reorderShots(project.id, next)
  }

  const handleAdd = () => {
    // 免费版每项目镜头数限制（PRD 16.1）
    if (!isMember && project.shots.length >= FREE_LIMITS.maxShotsPerProject) {
      setShowUpgrade(true)
      return
    }
    addShot(project.id, {
      shot_title: '新镜头',
      shot_description: '',
      duration: 3,
      shot_size: 'MS',
    })
  }

  const handleExport = () => {
    downloadText(
      `${project.project_name}-拍摄清单.txt`,
      exportProjectText(project)
    )
  }

  return (
    <div className="pb-28">
      <TopBar
        title={project.project_name}
        right={
          <button
            onClick={handleExport}
            className="text-xs text-[var(--color-brand)]"
          >
            导出
          </button>
        }
      />

      <div className="px-4 pt-3 fade-up">
        {/* 概览 */}
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone="brand">
              {PROJECT_TYPE_LABEL[project.project_type]}
            </Badge>
            {project.target_platform && (
              <Badge>{PLATFORM_LABEL[project.target_platform]}</Badge>
            )}
            <Badge>{project.aspect_ratio}</Badge>
            <Badge tone="success">
              {PROJECT_STATUS_LABEL[project.status]}
            </Badge>
          </div>

          <div className="flex items-end justify-between mt-4">
            <div>
              <p className="text-2xl font-extrabold text-[var(--color-brand)]">
                {project.completed_shot_count}
                <span className="text-sm text-[var(--color-text-dim)]">
                  /{project.shot_count}
                </span>
              </p>
              <p className="text-[11px] text-[var(--color-text-dim)]">
                已完成镜头
              </p>
            </div>
            <p className="text-xs text-[var(--color-text-soft)]">
              总时长 {formatDuration(project.total_duration)}
            </p>
          </div>
          <div className="mt-2">
            <ProgressBar pct={pct} />
          </div>

          <button
            onClick={() => nav(`/project/${project.id}/checklist`)}
            className="btn-brand rounded-xl w-full py-2.5 text-sm mt-4"
          >
            ✓ 进入拍摄清单
          </button>
        </GlassCard>

        {/* 镜头列表 */}
        <div className="flex items-center justify-between mt-5 mb-3">
          <h2 className="text-base font-bold flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-[var(--color-brand)]" />
            镜头卡片
          </h2>
          <button
            onClick={handleAdd}
            className="text-xs text-[var(--color-brand)]"
          >
            ＋ 添加镜头
          </button>
        </div>

        {project.shots.length === 0 ? (
          <EmptyState
            emoji="🎬"
            title="还没有镜头"
            desc="点击上方「添加镜头」开始规划"
            action={<BrandButton onClick={handleAdd}>添加第一个镜头</BrandButton>}
          />
        ) : (
          <div className="space-y-2.5">
            {project.shots.map((s, i) => (
              <div key={s.id} className="flex gap-2 items-stretch">
                <div className="flex-1 min-w-0">
                  <ShotCardItem
                    shot={s}
                    onClick={() =>
                      nav(`/project/${project.id}/shot/${s.id}`)
                    }
                  />
                </div>
                {/* 排序按钮 */}
                <div className="flex flex-col gap-1 justify-center">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="w-8 h-8 rounded-lg glass text-xs disabled:opacity-30"
                  >
                    ▲
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === project.shots.length - 1}
                    className="w-8 h-8 rounded-lg glass text-xs disabled:opacity-30"
                  >
                    ▼
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe flex gap-2.5">
        <button
          onClick={handleAdd}
          className="glass rounded-xl px-4 py-3 text-sm flex-1"
        >
          ＋ 添加镜头
        </button>
        <BrandButton
          className="flex-1"
          onClick={() => nav(`/project/${project.id}/checklist`)}
        >
          进入拍摄清单
        </BrandButton>
      </div>

      <UpgradeSheet
        open={showUpgrade}
        reason={`免费版每个项目最多 ${FREE_LIMITS.maxShotsPerProject} 个镜头，升级会员可添加无限镜头`}
        onClose={() => setShowUpgrade(false)}
      />
    </div>
  )
}
