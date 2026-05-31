import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, GlassCard } from '@/components/ui'
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  VIDEO_CATEGORY_LABEL,
  videoCover,
  type VideoCategory,
} from '@/data/videos'
import { formatDuration } from '@/lib/utils'

export function VideosPage() {
  const nav = useNavigate()
  const [cat, setCat] = useState<VideoCategory | 'all'>('all')

  const list = useMemo(
    () => (cat === 'all' ? VIDEOS : VIDEOS.filter((v) => v.category === cat)),
    [cat]
  )

  const counts = useMemo(() => {
    const m: Record<string, number> = {}
    VIDEOS.forEach((v) => (m[v.category] = (m[v.category] ?? 0) + 1))
    return m
  }, [])

  return (
    <div className="pb-10">
      <TopBar title="视频教程库" />

      <div className="px-4 pt-3 fade-up">
        <h1 className="text-xl font-extrabold">
          看视频<span className="text-gradient">学拍片</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
          成片案例、技巧教学、幕后花絮，边看边学
        </p>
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
          全部 {VIDEOS.length}
        </button>
        {VIDEO_CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              cat === c
                ? 'btn-brand border-transparent'
                : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
            }`}
          >
            {VIDEO_CATEGORY_LABEL[c]} {counts[c] ?? 0}
          </button>
        ))}
      </div>

      {/* 视频列表（横向大卡，适合视频） */}
      <div className="px-4 space-y-3">
        {list.map((v) => (
          <GlassCard
            key={v.id}
            onClick={() => nav(`/video/${v.id}`)}
            className="overflow-hidden"
          >
            <div className="relative">
              <MediaPlaceholder
                kind="video"
                ratio="16/9"
                label={v.title}
                rounded={false}
                src={videoCover(v.id)}
                className="!rounded-none"
              />
              {/* 播放按钮叠加 */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="w-12 h-12 rounded-full bg-black/45 border border-white/40 flex items-center justify-center">
                  <span className="text-white text-lg ml-0.5">▶</span>
                </span>
              </div>
              {/* 时长 */}
              <span className="absolute bottom-2 right-2 text-[10px] bg-black/60 text-white px-1.5 py-0.5 rounded">
                {formatDuration(v.duration)}
              </span>
              {v.is_premium && (
                <div className="absolute top-2 right-2">
                  <Badge tone="premium">会员</Badge>
                </div>
              )}
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2">
                <Badge tone="brand">{VIDEO_CATEGORY_LABEL[v.category]}</Badge>
                {v.author && (
                  <span className="text-[10px] text-[var(--color-text-dim)]">
                    {v.author}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold mt-1.5">{v.title}</p>
              <p className="text-[11px] text-[var(--color-text-soft)] mt-0.5 line-clamp-2">
                {v.desc}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
