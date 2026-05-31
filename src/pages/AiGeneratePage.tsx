import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { ShotCardItem } from '@/components/ShotCardItem'
import { BrandButton, CardHead, GlassCard } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'
import {
  PROJECT_TYPE_LABEL,
  PLATFORM_LABEL,
  HOME_QUICK_TYPES,
} from '@/constants/labels'
import type { ProjectType, TargetPlatform, ShotCard } from '@/types'
import {
  generateStoryboard,
  inferType,
  suggestProjectName,
} from '@/lib/aiStoryboard'
import { useUserStore } from '@/store/userStore'
import { AI_COST } from '@/constants/ai'
import { UpgradeSheet } from '@/components/UpgradeSheet'

const PLATFORMS: TargetPlatform[] = [
  'douyin',
  'xiaohongshu',
  'bilibili',
  'youtube',
  'tiktok',
]

export function AiGeneratePage() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const initialIdea = params.get('idea') ?? ''

  const [idea, setIdea] = useState(initialIdea)
  const [type, setType] = useState<ProjectType>(
    initialIdea ? inferType(initialIdea) : 'store'
  )
  const [platform, setPlatform] = useState<TargetPlatform>('douyin')
  const [shots, setShots] = useState<ShotCard[] | null>(null)
  const [generating, setGenerating] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)

  const createFromShots = useProjectStore((s) => s.createFromShots)
  const isMember = useUserStore((s) => s.isMember)
  const aiPoints = useUserStore((s) => s.aiPoints)
  const consumePoints = useUserStore((s) => s.consumePoints)

  const handleGenerate = () => {
    if (!idea.trim()) {
      alert('请输入拍摄想法')
      return
    }
    // AI 点数 / 会员校验（PRD 16.3）
    if (!consumePoints(AI_COST.generateStoryboard)) {
      setShowUpgrade(true)
      return
    }
    setGenerating(true)
    // 模拟 AI 思考过程
    setTimeout(() => {
      setShots(generateStoryboard({ idea, type }))
      setGenerating(false)
    }, 600)
  }

  const handleSave = () => {
    if (!shots) return
    const project = createFromShots(
      {
        project_name: suggestProjectName(idea, type),
        project_type: type,
        target_platform: platform,
        aspect_ratio: '9:16',
      },
      shots
    )
    nav(`/project/${project.id}`)
  }

  const chip = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-xs border transition ${
      active
        ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
        : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
    }`

  return (
    <div className="pb-28">
      <TopBar title="AI 文本转分镜" />

      <div className="px-4 pt-3 space-y-3 fade-up">
        <GlassCard className="p-3.5" glow>
          <CardHead icon="✨" title="输入你的文案 / 想法" />
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={3}
            placeholder="例如：我要拍一个咖啡店探店视频，突出环境高级、咖啡好喝，最后推荐大家来。"
            className="w-full glass rounded-lg px-3 py-2.5 text-sm outline-none resize-none placeholder:text-[var(--color-text-dim)]"
          />
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="🎬" title="视频类型" />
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
          <CardHead icon="📱" title="目标平台" />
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

        <BrandButton
          className="w-full"
          onClick={handleGenerate}
          disabled={generating}
        >
          {generating ? '正在生成分镜…' : '✨ 生成分镜'}
        </BrandButton>
        <p className="text-[11px] text-[var(--color-text-dim)] text-center -mt-1">
          {isMember
            ? '会员不限次生成'
            : `消耗 ${AI_COST.generateStoryboard} 点 · 剩余 ${aiPoints} 点`}
        </p>

        {/* 生成结果 */}
        {shots && (
          <div className="fade-up">
            <div className="flex items-center justify-between mt-2 mb-2">
              <h2 className="text-base font-bold flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[var(--color-brand)]" />
                生成结果（{shots.length} 个镜头）
              </h2>
              <button
                onClick={handleGenerate}
                className="text-xs text-[var(--color-text-soft)]"
              >
                ↻ 重新生成
              </button>
            </div>
            <p className="text-[11px] text-[var(--color-text-dim)] mb-3">
              保存为项目后，可逐个编辑每张镜头卡片
            </p>
            <div className="space-y-2.5">
              {shots.map((s) => (
                <ShotCardItem key={s.id} shot={s} />
              ))}
            </div>
          </div>
        )}
      </div>

      {shots && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe">
          <BrandButton className="w-full" onClick={handleSave}>
            保存为我的项目
          </BrandButton>
        </div>
      )}

      <UpgradeSheet
        open={showUpgrade}
        reason={`AI 点数不足（需 ${AI_COST.generateStoryboard} 点）。升级会员可不限次生成`}
        onClose={() => setShowUpgrade(false)}
      />
    </div>
  )
}
