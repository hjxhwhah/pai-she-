import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, GlassCard, ProgressBar, SectionTitle } from '@/components/ui'
import { TEMPLATES } from '@/data/templates'
import { useProjectStore } from '@/store/projectStore'
import {
  HOME_QUICK_TYPES,
  PROJECT_TYPE_EMOJI,
  PROJECT_TYPE_LABEL,
  DIFFICULTY_LABEL,
  PROJECT_STATUS_LABEL,
} from '@/constants/labels'
import { formatDuration, formatRelativeTime, progressPct } from '@/lib/utils'

const RECOMMENDED = [
  'tpl_store_coffee',
  'tpl_prod_lipstick',
  'tpl_drama_argue',
  'tpl_travel_oner',
  'tpl_talk_knowledge',
]

export function HomePage() {
  const nav = useNavigate()
  const [idea, setIdea] = useState('')
  const projects = useProjectStore((s) => s.projects)
  const recent = projects.slice(0, 3)

  const recommended = RECOMMENDED.map((id) =>
    TEMPLATES.find((t) => t.id === id)
  ).filter(Boolean)

  const handleGenerate = () => {
    if (!idea.trim()) {
      alert('请输入拍摄想法')
      return
    }
    nav(`/ai-generate?idea=${encodeURIComponent(idea.trim())}`)
  }

  return (
    <div className="px-4 fade-up">
      {/* 顶部标题 */}
      <div className="pt-4 pb-3 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            今天你要拍<span className="text-gradient">什么</span>？
          </h1>
          <p className="text-xs text-[var(--color-text-soft)] mt-1">
            照着镜头卡片拍，像导演一样完成视频
          </p>
        </div>
        <button
          onClick={() => nav('/search')}
          className="w-9 h-9 shrink-0 rounded-full glass flex items-center justify-center text-base mt-1"
          aria-label="搜索"
        >
          🔍
        </button>
      </div>

      {/* A. AI 输入区 */}
      <GlassCard className="p-3" glow>
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          rows={2}
          placeholder="输入你想拍的视频，例如：高级感咖啡店探店"
          className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-[var(--color-text-dim)]"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-[11px] text-[var(--color-text-dim)]">
            AI 帮你把想法拆成可拍的镜头卡片
          </span>
          <button
            onClick={handleGenerate}
            className="btn-brand rounded-lg px-4 py-2 text-xs"
          >
            ✨ 生成分镜
          </button>
        </div>
      </GlassCard>

      {/* B. 拍摄类型快捷入口 */}
      <SectionTitle title="按类型快速开始" />
      <div className="grid grid-cols-4 gap-2.5">
        {HOME_QUICK_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => nav(`/templates?type=${type}`)}
            className="glass glass-hover rounded-2xl py-3 flex flex-col items-center gap-1.5 transition"
          >
            <span className="text-xl">{PROJECT_TYPE_EMOJI[type]}</span>
            <span className="text-[11px] text-[var(--color-text-soft)]">
              {PROJECT_TYPE_LABEL[type]}
            </span>
          </button>
        ))}
      </div>

      {/* 视频教程入口（新增） */}
      <SectionTitle
        title="视频教程"
        action="全部"
        onAction={() => nav('/videos')}
      />
      <GlassCard
        className="p-4 flex items-center gap-3.5"
        onClick={() => nav('/videos')}
        glow
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-[var(--color-surface-2)] shrink-0">
          ▶
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">看视频学拍片</p>
          <p className="text-[11px] text-[var(--color-text-soft)] mt-0.5">
            成片案例 · 技巧教学 · 幕后花絮 · 灵感速览
          </p>
        </div>
        <span className="text-[var(--color-text-dim)]">›</span>
      </GlassCard>

      {/* C. 推荐模板横滑 */}
      <SectionTitle
        title="推荐模板"
        action="全部"
        onAction={() => nav('/templates')}
      />
      <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {recommended.map((t) => (
          <GlassCard
            key={t!.id}
            onClick={() => nav(`/template/${t!.id}`)}
            className="shrink-0 w-44 overflow-hidden"
          >
            <MediaPlaceholder
              kind="video"
              ratio="9/16"
              label={t!.name}
              rounded={false}
              src={t!.preview_video_url}
              className="!rounded-none"
            />
            <div className="p-2.5">
              <p className="text-xs font-semibold truncate">{t!.name}</p>
              <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5 truncate">
                {t!.scene_desc}
              </p>
              <div className="flex items-center gap-1 mt-2 flex-wrap">
                <Badge tone="brand">{t!.shot_count}个镜头</Badge>
                <Badge>{formatDuration(t!.shooting_duration * 60)}</Badge>
                <Badge tone={t!.is_premium ? 'premium' : 'success'}>
                  {DIFFICULTY_LABEL[t!.difficulty]}
                </Badge>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* D. 我的项目 */}
      <SectionTitle
        title="我的项目"
        action={recent.length ? '全部' : undefined}
        onAction={() => nav('/projects')}
      />
      {recent.length === 0 ? (
        <GlassCard className="p-6 text-center">
          <p className="text-sm text-[var(--color-text-soft)]">
            还没有项目，先从一个模板开始吧
          </p>
          <button
            onClick={() => nav('/templates')}
            className="btn-brand rounded-lg px-4 py-2 text-xs mt-3"
          >
            浏览模板
          </button>
        </GlassCard>
      ) : (
        <div className="space-y-2.5">
          {recent.map((p) => {
            const pct = progressPct(p.completed_shot_count, p.shot_count)
            return (
              <GlassCard
                key={p.id}
                onClick={() => nav(`/project/${p.id}`)}
                className="p-3 flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-[var(--color-surface-2)] shrink-0">
                  {PROJECT_TYPE_EMOJI[p.project_type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold truncate">
                      {p.project_name}
                    </p>
                    <Badge tone="brand">
                      {PROJECT_STATUS_LABEL[p.status]}
                    </Badge>
                  </div>
                  <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                    {p.completed_shot_count}/{p.shot_count} 镜头 ·{' '}
                    {formatRelativeTime(p.updated_at)}
                  </p>
                  <div className="mt-2">
                    <ProgressBar pct={pct} />
                  </div>
                </div>
              </GlassCard>
            )
          })}
        </div>
      )}

      <div className="h-4" />
    </div>
  )
}
