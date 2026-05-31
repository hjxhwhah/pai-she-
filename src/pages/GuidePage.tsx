import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, CardHead, GlassCard } from '@/components/ui'
import { getGuide } from '@/data/guides'
import { asset } from '@/lib/assets'

export function GuidePage() {
  const { id } = useParams()
  const guide = id ? getGuide(id) : undefined
  const [step, setStep] = useState(0)

  if (!guide) {
    return (
      <div>
        <TopBar title="拍摄引导" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          引导不存在
        </p>
      </div>
    )
  }

  const cur = guide.steps[step]

  return (
    <div className="pb-10">
      <TopBar title={guide.name_cn} />

      {/* 标题区（参考图大标题风格） */}
      <div className="px-4 pt-4 fade-up">
        <h1 className="text-2xl font-extrabold">
          <span className="text-gradient">{guide.name_cn}</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1.5 leading-relaxed">
          {guide.intro}
        </p>
      </div>

      {/* 分步引导：示范画面 + 步骤切换（核心交互） */}
      <div className="px-4 mt-4">
        <div className="relative">
          <MediaPlaceholder
            kind="video"
            ratio="9/16"
            label={`步骤 ${step + 1} · ${cur.title}`}
            src={asset(cur.mediaBase)}
            className="max-h-[46vh] mx-auto"
          />
          {/* 步骤进度指示 */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {guide.steps.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all ${
                  i === step
                    ? 'w-6 bg-[var(--color-brand)]'
                    : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 当前步骤卡 */}
        <GlassCard className="p-3.5 mt-3" glow>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-6 h-6 rounded-full btn-brand flex items-center justify-center text-[11px] font-bold">
              {step + 1}
            </span>
            <span className="text-sm font-semibold">{cur.title}</span>
            <span className="ml-auto text-[10px] text-[var(--color-text-dim)]">
              {step + 1}/{guide.steps.length}
            </span>
          </div>
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {cur.desc}
          </p>
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="glass rounded-lg px-4 py-2 text-xs disabled:opacity-30"
            >
              上一步
            </button>
            <button
              onClick={() =>
                setStep((s) => Math.min(guide.steps.length - 1, s + 1))
              }
              disabled={step === guide.steps.length - 1}
              className="btn-brand rounded-lg px-4 py-2 text-xs flex-1 disabled:opacity-40"
            >
              下一步
            </button>
          </div>
        </GlassCard>
      </div>

      {/* 信息卡片区（参考图左右卡） */}
      <div className="px-4 mt-3 space-y-3">
        <GlassCard className="p-3.5">
          <CardHead icon="💡" title={`什么是${guide.name_cn}？`} />
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {guide.what}
          </p>
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="🎬" title="拍摄技巧" />
          <ul className="space-y-1.5">
            {guide.tips.map((t) => (
              <li
                key={t}
                className="text-xs text-[var(--color-text-soft)] flex gap-2"
              >
                <span className="text-[var(--color-brand)]">•</span>
                {t}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="🎞️" title="适用场景" />
          <div className="flex flex-wrap gap-1.5">
            {guide.scenes.map((s) => (
              <Badge key={s} tone="brand">
                {s}
              </Badge>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-3.5">
          <CardHead icon="⚙️" title="推荐参数" />
          <div className="space-y-2">
            {guide.params.map((p) => (
              <div
                key={p.k}
                className="flex items-center justify-between text-xs border-b border-[var(--color-line)] pb-1.5 last:border-0"
              >
                <span className="text-[var(--color-text-dim)]">{p.k}</span>
                <span className="text-[var(--color-text)] font-medium">
                  {p.v}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
