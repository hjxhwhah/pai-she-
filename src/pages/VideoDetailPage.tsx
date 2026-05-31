import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, CardHead, GlassCard } from '@/components/ui'
import {
  VIDEOS,
  getVideo,
  videoCover,
  videoSrc,
  VIDEO_CATEGORY_LABEL,
} from '@/data/videos'
import { formatDuration } from '@/lib/utils'

export function VideoDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const video = id ? getVideo(id) : undefined

  if (!video) {
    return (
      <div>
        <TopBar title="视频" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          视频不存在
        </p>
      </div>
    )
  }

  // 同分类的其它视频推荐
  const related = VIDEOS.filter(
    (v) => v.category === video.category && v.id !== video.id
  ).slice(0, 4)

  return (
    <div className="pb-10">
      <TopBar title={VIDEO_CATEGORY_LABEL[video.category]} />

      {/* 播放器：有真实视频用 video，没有显示封面占位 */}
      <div className="px-4 pt-3">
        <MediaPlaceholder
          kind="video"
          ratio="16/9"
          label={video.title}
          src={videoSrc(video.id) ?? videoCover(video.id)}
        />
      </div>

      <div className="px-4 fade-up">
        <h1 className="text-lg font-extrabold mt-3">{video.title}</h1>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <Badge tone="brand">{VIDEO_CATEGORY_LABEL[video.category]}</Badge>
          <Badge>{formatDuration(video.duration)}</Badge>
          {video.is_premium && <Badge tone="premium">会员</Badge>}
          {video.author && (
            <span className="text-[11px] text-[var(--color-text-dim)]">
              {video.author}
            </span>
          )}
        </div>

        <GlassCard className="p-3.5 mt-4">
          <CardHead icon="📄" title="内容简介" />
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {video.desc}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {video.tags.map((t) => (
              <Badge key={t}>#{t}</Badge>
            ))}
          </div>
        </GlassCard>

        {!videoSrc(video.id) && (
          <p className="text-[11px] text-[var(--color-text-dim)] text-center mt-3">
            视频文件待提供：把 {video.id}.mp4 放进 src/assets/media 即可播放
          </p>
        )}

        {related.length > 0 && (
          <>
            <h2 className="text-base font-bold mt-6 mb-3 flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[var(--color-brand)]" />
              相关视频
            </h2>
            <div className="space-y-2.5">
              {related.map((v) => (
                <GlassCard
                  key={v.id}
                  onClick={() => {
                    nav(`/video/${v.id}`)
                  }}
                  className="p-2.5 flex gap-3 items-center"
                >
                  <div className="relative w-28 shrink-0">
                    <MediaPlaceholder
                      kind="video"
                      ratio="16/9"
                      label={v.title}
                      src={videoCover(v.id)}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold line-clamp-2">
                      {v.title}
                    </p>
                    <p className="text-[10px] text-[var(--color-text-dim)] mt-1">
                      {formatDuration(v.duration)}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
