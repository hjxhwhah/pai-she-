import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { BrandButton, CardHead, GlassCard } from '@/components/ui'
import { UpgradeSheet } from '@/components/UpgradeSheet'
import { useProjectStore } from '@/store/projectStore'
import { useUserStore, FREE_LIMITS } from '@/store/userStore'
import {
  PROJECT_TYPE_LABEL,
  PLATFORM_LABEL,
  ASPECT_RATIOS,
  HOME_QUICK_TYPES,
} from '@/constants/labels'
import type { ProjectType, TargetPlatform, AspectRatio } from '@/types'

const PLATFORMS: TargetPlatform[] = [
  'douyin',
  'xiaohongshu',
  'bilibili',
  'youtube',
  'instagram',
  'tiktok',
]

export function CreateProjectPage() {
  const nav = useNavigate()
  const createProject = useProjectStore((s) => s.createProject)
  const projectCount = useProjectStore((s) => s.projects.length)
  const isMember = useUserStore((s) => s.isMember)

  const [name, setName] = useState('')
  const [type, setType] = useState<ProjectType | null>(null)
  const [platform, setPlatform] = useState<TargetPlatform | null>(null)
  const [ratio, setRatio] = useState<AspectRatio>('9:16')
  const [showUpgrade, setShowUpgrade] = useState(false)

  const canSubmit = name.trim() && type && platform

  const handleCreate = () => {
    if (!canSubmit) return
    // 免费版项目数限制（PRD 16.1）
    if (!isMember && projectCount >= FREE_LIMITS.maxProjects) {
      setShowUpgrade(true)
      return
    }
    const p = createProject({
      project_name: name.trim(),
      project_type: type!,
      target_platform: platform!,
      aspect_ratio: ratio,
    })
    nav(`/project/${p.id}`)
  }

  const chip = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-xs border transition ${
      active
        ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
        : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
    }`

  return (
    <div className="pb-28">
      <TopBar title="新建项目" />
      <div className="px-4 pt-3 space-y-3 fade-up">
        <GlassCard className="p-3.5">
          <CardHead icon="📝" title="项目名称" />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：周末咖啡店探店"
            className="w-full glass rounded-lg px-3 py-2.5 text-sm outline-none placeholder:text-[var(--color-text-dim)]"
          />
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="🎬" title="视频类型 *" />
          <div className="flex flex-wrap gap-2">
            {HOME_QUICK_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={chip(type === t)}
              >
                {PROJECT_TYPE_LABEL[t]}
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="📱" title="目标平台 *" />
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={chip(platform === p)}
              >
                {PLATFORM_LABEL[p]}
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="🖼️" title="画幅比例 *" />
          <div className="flex flex-wrap gap-2">
            {ASPECT_RATIOS.map((r) => (
              <button
                key={r}
                onClick={() => setRatio(r)}
                className={chip(ratio === r)}
              >
                {r}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe">
        <BrandButton
          className="w-full"
          disabled={!canSubmit}
          onClick={handleCreate}
        >
          创建项目
        </BrandButton>
      </div>

      <UpgradeSheet
        open={showUpgrade}
        reason={`免费版最多 ${FREE_LIMITS.maxProjects} 个项目，升级会员可创建无限项目`}
        onClose={() => setShowUpgrade(false)}
      />
    </div>
  )
}
