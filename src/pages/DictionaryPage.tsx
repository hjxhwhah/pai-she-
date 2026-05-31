import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, GlassCard } from '@/components/ui'
import { TECHNIQUES, TECHNIQUE_CATEGORIES } from '@/data/techniques'
import { TECHNIQUE_CATEGORY_LABEL } from '@/constants/labels'
import type { TechniqueCategory } from '@/types'

export function DictionaryPage() {
  const nav = useNavigate()
  const [cat, setCat] = useState<TechniqueCategory | 'all'>('all')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    return TECHNIQUES.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false
      if (q.trim()) {
        const s = q.trim().toLowerCase()
        return (
          t.name_cn.toLowerCase().includes(s) ||
          t.name_en.toLowerCase().includes(s)
        )
      }
      return true
    })
  }, [cat, q])

  const counts = useMemo(() => {
    const m: Record<string, number> = {}
    TECHNIQUES.forEach((t) => {
      m[t.category] = (m[t.category] ?? 0) + 1
    })
    return m
  }, [])

  return (
    <div className="fade-up">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-extrabold">镜头词典</h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
          用图片和视频理解拍摄技法，看完就能练
        </p>
      </div>

      {/* 搜索 */}
      <div className="px-4">
        <div className="glass rounded-xl px-3 py-2.5 flex items-center gap-2">
          <span className="text-sm opacity-60">🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索技法，例如：暗侧光 / Dolly Zoom"
            className="bg-transparent outline-none text-sm flex-1 placeholder:text-[var(--color-text-dim)]"
          />
        </div>
      </div>

      {/* 分类 */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        <button
          onClick={() => setCat('all')}
          className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
            cat === 'all'
              ? 'btn-brand border-transparent'
              : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
          }`}
        >
          全部 {TECHNIQUES.length}
        </button>
        {TECHNIQUE_CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              cat === c
                ? 'btn-brand border-transparent'
                : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
            }`}
          >
            {TECHNIQUE_CATEGORY_LABEL[c]} {counts[c] ?? 0}
          </button>
        ))}
      </div>

      {/* 技法网格 */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {list.map((t) => (
          <GlassCard
            key={t.id}
            onClick={() => nav(`/technique/${t.id}`)}
            className="overflow-hidden"
          >
            <MediaPlaceholder
              kind="image"
              ratio="4/3"
              label={t.name_cn}
              rounded={false}
              src={t.cover_image_url}
              className="!rounded-none"
            />
            <div className="p-2.5">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold truncate">{t.name_cn}</p>
                {t.is_premium && <Badge tone="premium">会员</Badge>}
              </div>
              <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5 truncate">
                {t.name_en}
              </p>
              <div className="flex gap-1 mt-1.5 flex-wrap">
                <Badge tone="brand">
                  {TECHNIQUE_CATEGORY_LABEL[t.category]}
                </Badge>
                {t.demo_video_url ? (
                  <Badge tone="success">有视频</Badge>
                ) : null}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
      <div className="h-4" />
    </div>
  )
}
