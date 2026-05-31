import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { Badge, GlassCard } from '@/components/ui'
import { TEMPLATES } from '@/data/templates'
import { TECHNIQUES } from '@/data/techniques'
import {
  PROJECT_TYPE_LABEL,
  TECHNIQUE_CATEGORY_LABEL,
} from '@/constants/labels'

const TOOLS = [
  { to: '/tools/focal', name: '等效焦段换算器', kw: '焦段 镜头 焦距 倍率' },
  { to: '/ai-generate', name: 'AI 文本转分镜', kw: 'ai 分镜 文案 生成' },
  { to: '/tools/sound-bridge', name: '声桥 J-Cut/L-Cut', kw: '声音 声桥 jcut lcut 剪辑' },
  { to: '/tools/voice-enhance', name: '人声增强', kw: '人声 降噪 音频 声音' },
  { to: '/tools/stop-motion', name: '洋葱皮定格动画', kw: '定格 动画 洋葱皮 逐帧' },
  { to: '/guide/hitchcock', name: '希区柯克变焦', kw: '希区柯克 变焦 dolly zoom 眩晕' },
  { to: '/guide/fake_oner', name: '伪一镜到底', kw: '一镜到底 转场 穿越' },
]

export function SearchPage() {
  const nav = useNavigate()
  const [q, setQ] = useState('')

  const s = q.trim().toLowerCase()

  const result = useMemo(() => {
    if (!s) return null
    const templates = TEMPLATES.filter(
      (t) =>
        t.name.toLowerCase().includes(s) ||
        t.scene_desc.toLowerCase().includes(s) ||
        t.tags.some((x) => x.toLowerCase().includes(s))
    )
    const techniques = TECHNIQUES.filter(
      (t) =>
        t.name_cn.toLowerCase().includes(s) ||
        t.name_en.toLowerCase().includes(s) ||
        t.emotion_tags.some((x) => x.toLowerCase().includes(s))
    )
    const tools = TOOLS.filter(
      (t) => t.name.toLowerCase().includes(s) || t.kw.toLowerCase().includes(s)
    )
    return { templates, techniques, tools }
  }, [s])

  const total = result
    ? result.templates.length + result.techniques.length + result.tools.length
    : 0

  return (
    <div className="pb-10">
      <TopBar title="搜索" />

      <div className="px-4 pt-3">
        <div className="glass rounded-xl px-3 py-2.5 flex items-center gap-2 glow-edge">
          <span className="text-sm opacity-60">🔍</span>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜模板、技法、工具，例如：探店 / 暗侧光 / 焦段"
            className="bg-transparent outline-none text-sm flex-1 placeholder:text-[var(--color-text-dim)]"
          />
          {q && (
            <button
              onClick={() => setQ('')}
              className="text-[var(--color-text-dim)] text-sm"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="px-4 fade-up mt-4">
        {!s && (
          <div className="text-center py-12">
            <p className="text-3xl mb-2 opacity-70">🔍</p>
            <p className="text-sm text-[var(--color-text-soft)]">
              输入关键词，一次搜遍模板 / 技法 / 工具
            </p>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {['探店', '口播', '暗侧光', '运镜', '焦段', '字幕'].map((k) => (
                <button
                  key={k}
                  onClick={() => setQ(k)}
                  className="glass rounded-full px-3 py-1.5 text-xs text-[var(--color-text-soft)]"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        {s && total === 0 && (
          <p className="text-center text-sm text-[var(--color-text-dim)] py-16">
            没有找到「{q}」相关内容
          </p>
        )}

        {result && result.templates.length > 0 && (
          <>
            <h2 className="text-xs text-[var(--color-text-dim)] mb-2 mt-2">
              模板 · {result.templates.length}
            </h2>
            <div className="space-y-2 mb-4">
              {result.templates.map((t) => (
                <GlassCard
                  key={t.id}
                  onClick={() => nav(`/template/${t.id}`)}
                  className="p-3 flex items-center gap-3"
                >
                  <span className="text-lg">🎞️</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{t.name}</p>
                    <p className="text-[11px] text-[var(--color-text-dim)] truncate">
                      {t.scene_desc}
                    </p>
                  </div>
                  <Badge tone="brand">{PROJECT_TYPE_LABEL[t.project_type]}</Badge>
                </GlassCard>
              ))}
            </div>
          </>
        )}

        {result && result.techniques.length > 0 && (
          <>
            <h2 className="text-xs text-[var(--color-text-dim)] mb-2">
              技法 · {result.techniques.length}
            </h2>
            <div className="space-y-2 mb-4">
              {result.techniques.map((t) => (
                <GlassCard
                  key={t.id}
                  onClick={() => nav(`/technique/${t.id}`)}
                  className="p-3 flex items-center gap-3"
                >
                  <span className="text-lg">📖</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{t.name_cn}</p>
                    <p className="text-[11px] text-[var(--color-text-dim)] truncate">
                      {t.name_en}
                    </p>
                  </div>
                  <Badge tone="brand">
                    {TECHNIQUE_CATEGORY_LABEL[t.category]}
                  </Badge>
                </GlassCard>
              ))}
            </div>
          </>
        )}

        {result && result.tools.length > 0 && (
          <>
            <h2 className="text-xs text-[var(--color-text-dim)] mb-2">
              工具 · {result.tools.length}
            </h2>
            <div className="space-y-2">
              {result.tools.map((t) => (
                <GlassCard
                  key={t.to}
                  onClick={() => nav(t.to)}
                  className="p-3 flex items-center gap-3"
                >
                  <span className="text-lg">🧰</span>
                  <p className="text-sm font-medium flex-1">{t.name}</p>
                  <span className="text-[var(--color-text-dim)]">›</span>
                </GlassCard>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
