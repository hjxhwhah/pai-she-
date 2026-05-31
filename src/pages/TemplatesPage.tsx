import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, GlassCard } from '@/components/ui'
import { TEMPLATES } from '@/data/templates'
import {
  PROJECT_TYPE_LABEL,
  DIFFICULTY_LABEL,
  HOME_QUICK_TYPES,
} from '@/constants/labels'
import type { ProjectType } from '@/types'
import { formatDuration } from '@/lib/utils'

const ALL_TYPES: (ProjectType | 'all')[] = ['all', ...HOME_QUICK_TYPES]

// 二级标签（PRD 5.2）
const SUB_TAGS = [
  '高级感',
  '电影感',
  '快速出片',
  '新手友好',
  '需要灯光',
  '适合室内',
  '适合户外',
  '需要人物',
]

export function TemplatesPage() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const initType = (params.get('type') as ProjectType) || 'all'
  const [type, setType] = useState<ProjectType | 'all'>(initType)
  const [tag, setTag] = useState<string | null>(null)

  const list = useMemo(() => {
    return TEMPLATES.filter((t) => {
      if (type !== 'all' && t.project_type !== type) return false
      if (tag && !t.tags.includes(tag)) return false
      return true
    })
  }, [type, tag])

  return (
    <div className="fade-up">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-extrabold">模板中心</h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
          {type === 'all'
            ? '不用先学理论，直接选模板开拍'
            : `当前筛选：${PROJECT_TYPE_LABEL[type]}`}
        </p>
      </div>

      {/* 一级分类 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2">
        {ALL_TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              type === t
                ? 'btn-brand border-transparent'
                : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
            }`}
          >
            {t === 'all' ? '全部' : PROJECT_TYPE_LABEL[t]}
          </button>
        ))}
      </div>

      {/* 二级标签 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2">
        {SUB_TAGS.map((s) => (
          <button
            key={s}
            onClick={() => setTag(tag === s ? null : s)}
            className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] border transition ${
              tag === s
                ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.4)] bg-[rgba(53,224,212,0.1)]'
                : 'text-[var(--color-text-dim)] border-[var(--color-line)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* 模板卡片网格 */}
      <div className="px-4 grid grid-cols-2 gap-3 mt-2">
        {list.map((t) => (
          <GlassCard
            key={t.id}
            onClick={() => nav(`/template/${t.id}`)}
            className="overflow-hidden"
          >
            <div className="relative">
              <MediaPlaceholder
                kind="video"
                ratio="9/16"
                label={t.name}
                rounded={false}
                src={t.preview_video_url}
                className="!rounded-none"
              />
              {t.is_premium && (
                <div className="absolute top-2 right-2">
                  <Badge tone="premium">会员</Badge>
                </div>
              )}
            </div>
            <div className="p-2.5">
              <p className="text-xs font-semibold leading-tight line-clamp-2 min-h-[2rem]">
                {t.name}
              </p>
              <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                <Badge tone="brand">{t.shot_count}镜</Badge>
                <Badge>{DIFFICULTY_LABEL[t.difficulty]}</Badge>
              </div>
              <p className="text-[10px] text-[var(--color-text-dim)] mt-1.5">
                成片约 {formatDuration(t.film_duration)} · 拍摄约{' '}
                {t.shooting_duration}分钟
              </p>
            </div>
          </GlassCard>
        ))}
      </div>

      {list.length === 0 && (
        <p className="text-center text-sm text-[var(--color-text-dim)] py-16">
          该筛选下暂无模板
        </p>
      )}
      <div className="h-4" />
    </div>
  )
}
