import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, BrandButton, CardHead, GlassCard } from '@/components/ui'
import { getTechnique } from '@/data/techniques'
import { getTemplate } from '@/data/templates'
import { useProjectStore } from '@/store/projectStore'
import { useFavoriteStore } from '@/store/favoriteStore'
import {
  TECHNIQUE_CATEGORY_LABEL,
  PROJECT_TYPE_LABEL,
} from '@/constants/labels'

export function TechniqueDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const tech = id ? getTechnique(id) : undefined
  const createFromShots = useProjectStore((s) => s.createFromShots)
  const isFav = useFavoriteStore((s) => s.isTechniqueFav)
  const toggleFav = useFavoriteStore((s) => s.toggleTechnique)
  const [showTheory, setShowTheory] = useState(false)

  if (!tech) {
    return (
      <div>
        <TopBar title="技法详情" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          技法不存在
        </p>
      </div>
    )
  }

  const handlePractice = () => {
    const project = createFromShots(
      {
        project_name: `练习：${tech.name_cn}`,
        project_type: tech.suitable_types[0] ?? 'vlog',
        aspect_ratio: '9:16',
      },
      [
        {
          id: 'tmp',
          shot_number: 1,
          shot_title: `练习 ${tech.name_cn}`,
          shot_description: tech.practice_task,
          duration: 5,
          status: 'todo',
          shooting_note: tech.shooting_steps.join('；'),
        },
      ]
    )
    nav(`/project/${project.id}`)
  }

  const related = tech.related_templates
    .map((tid) => getTemplate(tid))
    .filter(Boolean)

  return (
    <div className="pb-28">
      <TopBar
        title={tech.name_cn}
        right={
          <button
            onClick={() => toggleFav(tech.id)}
            className={`text-lg ${
              isFav(tech.id)
                ? 'text-[var(--color-brand)]'
                : 'text-[var(--color-text-soft)]'
            }`}
            aria-label="收藏"
          >
            {isFav(tech.id) ? '★' : '☆'}
          </button>
        }
      />

      {/* 标题区 */}
      <div className="px-4 pt-4 fade-up">
        <h1 className="text-2xl font-extrabold">
          <span className="text-gradient">{tech.name_cn}</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1">
          {tech.name_en} · {TECHNIQUE_CATEGORY_LABEL[tech.category]}
        </p>
      </div>

      {/* 示范视频 */}
      <div className="px-4 mt-3">
        <MediaPlaceholder
          kind="video"
          ratio="9/16"
          label={`${tech.name_cn} · 示范视频`}
          src={tech.demo_video_url}
          className="max-h-[48vh] mx-auto"
        />
      </div>

      <div className="px-4 space-y-3 mt-4">
        {/* 适用标签 */}
        <GlassCard className="p-3.5">
          <CardHead icon="🎯" title="适合拍什么" />
          <div className="flex gap-1.5 flex-wrap">
            {tech.suitable_types.map((t) => (
              <Badge key={t} tone="brand">
                {PROJECT_TYPE_LABEL[t]}
              </Badge>
            ))}
            {tech.emotion_tags.map((e) => (
              <Badge key={e}>{e}</Badge>
            ))}
          </div>
        </GlassCard>

        {/* 错误 / 正确对比（PRD 13.2 对比图，参考图「效果对比」卡片样式） */}
        <GlassCard className="p-3.5">
          <CardHead icon="🆚" title="效果对比" />
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl overflow-hidden border border-[rgba(255,90,122,0.3)]">
              <div className="flex items-center gap-1 px-2 py-1.5 bg-[rgba(255,90,122,0.1)]">
                <span className="text-[var(--color-accent)] text-xs">✕</span>
                <span className="text-[11px] text-[var(--color-accent)]">
                  普通拍法
                </span>
              </div>
              <MediaPlaceholder
                kind="image"
                ratio="4/5"
                label="普通拍法"
                rounded={false}
                src={tech.bad_example_image_url}
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[rgba(53,224,212,0.35)]">
              <div className="flex items-center gap-1 px-2 py-1.5 bg-[rgba(53,224,212,0.1)]">
                <span className="text-[var(--color-brand)] text-xs">✓</span>
                <span className="text-[11px] text-[var(--color-brand)]">
                  正确拍法
                </span>
              </div>
              <MediaPlaceholder
                kind="image"
                ratio="4/5"
                label="正确拍法"
                rounded={false}
                src={tech.good_example_image_url}
              />
            </div>
          </div>
        </GlassCard>

        {/* 拍摄步骤 */}
        <GlassCard className="p-3.5">
          <CardHead icon="📝" title="拍摄步骤" />
          <ol className="space-y-2">
            {tech.shooting_steps.map((s, i) => (
              <li key={i} className="flex gap-2.5 text-xs">
                <span className="w-5 h-5 shrink-0 rounded-full bg-[rgba(53,224,212,0.14)] border border-[rgba(53,224,212,0.3)] text-[var(--color-brand)] flex items-center justify-center text-[10px] font-bold">
                  {i + 1}
                </span>
                <span className="text-[var(--color-text-soft)] leading-relaxed pt-0.5">
                  {s}
                </span>
              </li>
            ))}
          </ol>
        </GlassCard>

        {/* 常见错误 */}
        <GlassCard className="p-3.5">
          <CardHead icon="⚠️" title="常见错误" />
          <ul className="space-y-1.5">
            {tech.common_mistakes.map((m, i) => (
              <li
                key={i}
                className="text-xs text-[var(--color-text-soft)] flex gap-2"
              >
                <span className="text-[var(--color-accent)]">✕</span>
                {m}
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* 练习任务 */}
        <GlassCard className="p-3.5" glow>
          <CardHead icon="🎬" title="练习任务" />
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {tech.practice_task}
          </p>
        </GlassCard>

        {/* 理论（折叠，PRD 要求理论不放主视觉） */}
        <GlassCard className="p-3.5">
          <button
            onClick={() => setShowTheory((v) => !v)}
            className="flex items-center w-full"
          >
            <CardHead icon="📚" title="理论解释" />
            <span className="ml-auto text-xs text-[var(--color-text-dim)]">
              {showTheory ? '收起 ▲' : '展开 ▼'}
            </span>
          </button>
          {showTheory && (
            <p className="text-xs text-[var(--color-text-soft)] leading-relaxed mt-1">
              {tech.theory_text}
            </p>
          )}
        </GlassCard>

        {/* 相关模板 */}
        {related.length > 0 && (
          <GlassCard className="p-3.5">
            <CardHead icon="🔗" title="相关模板" />
            <div className="space-y-2">
              {related.map((t) => (
                <button
                  key={t!.id}
                  onClick={() => nav(`/template/${t!.id}`)}
                  className="flex items-center gap-2 w-full text-left glass rounded-xl p-2"
                >
                  <span className="text-sm">🎞️</span>
                  <span className="text-xs flex-1 truncate">{t!.name}</span>
                  <span className="text-xs text-[var(--color-text-dim)]">›</span>
                </button>
              ))}
            </div>
          </GlassCard>
        )}
      </div>

      {/* 底部练习按钮 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe">
        <BrandButton className="w-full" onClick={handlePractice}>
          🎯 练习这个镜头
        </BrandButton>
      </div>
    </div>
  )
}
