import type { ShotCard } from '@/types'
import { MediaPlaceholder } from './MediaPlaceholder'
import { Badge } from './ui'
import {
  SHOT_SIZE_LABEL,
  MOVEMENT_LABEL,
  ANGLE_LABEL,
  LIGHTING_LABEL,
  LENS_LABEL,
  SOUND_LABEL,
} from '@/constants/labels'
import { formatDuration } from '@/lib/utils'

/** 镜头卡片（展示用，模板详情 / 项目详情通用） */
export function ShotCardItem({
  shot,
  onClick,
}: {
  shot: ShotCard
  onClick?: () => void
}) {
  const params: string[] = []
  if (shot.shot_size) params.push(SHOT_SIZE_LABEL[shot.shot_size])
  if (shot.camera_angle) params.push(ANGLE_LABEL[shot.camera_angle])
  if (shot.movement) params.push(MOVEMENT_LABEL[shot.movement])
  if (shot.lens_choice) params.push(LENS_LABEL[shot.lens_choice])
  if (shot.lighting) params.push(LIGHTING_LABEL[shot.lighting])
  if (shot.sound) params.push(SOUND_LABEL[shot.sound])

  return (
    <div
      onClick={onClick}
      className="glass glass-hover rounded-2xl p-2.5 flex gap-3 transition"
    >
      <div className="relative shrink-0">
        <MediaPlaceholder
          kind="image"
          ratio="9/16"
          label={shot.shot_title}
          src={shot.example_image_url}
          className="w-16"
        />
        <span className="absolute -top-1.5 -left-1.5 w-6 h-6 rounded-full btn-brand flex items-center justify-center text-[11px] font-bold">
          {shot.shot_number}
        </span>
      </div>

      <div className="flex-1 min-w-0 py-0.5">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold truncate">{shot.shot_title}</p>
          <span className="text-[10px] text-[var(--color-text-dim)] ml-auto shrink-0">
            {formatDuration(shot.duration)}
          </span>
        </div>
        {shot.shot_description && (
          <p className="text-[11px] text-[var(--color-text-soft)] mt-0.5 line-clamp-2">
            {shot.shot_description}
          </p>
        )}
        <div className="flex items-center gap-1 mt-1.5 flex-wrap">
          {params.slice(0, 4).map((p, i) => (
            <Badge key={i}>{p}</Badge>
          ))}
        </div>
        {shot.subtitle_note && (
          <p className="text-[10px] text-[var(--color-brand)] mt-1">
            字幕：{shot.subtitle_note}
          </p>
        )}
      </div>
    </div>
  )
}
