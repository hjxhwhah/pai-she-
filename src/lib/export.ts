import type { UserProject } from '@/types'
import {
  PROJECT_TYPE_LABEL,
  PLATFORM_LABEL,
  SHOT_SIZE_LABEL,
  ANGLE_LABEL,
  MOVEMENT_LABEL,
  LENS_LABEL,
  LIGHTING_LABEL,
  SOUND_LABEL,
  SHOT_STATUS_LABEL,
} from '@/constants/labels'
import { formatDuration } from './utils'

/** 把项目导出为可读的拍摄清单文本（Shot List） */
export function exportProjectText(p: UserProject): string {
  const lines: string[] = []
  lines.push(`【${p.project_name}】拍摄清单`)
  lines.push('')
  lines.push(`类型：${PROJECT_TYPE_LABEL[p.project_type]}`)
  if (p.target_platform)
    lines.push(`平台：${PLATFORM_LABEL[p.target_platform]}`)
  lines.push(`画幅：${p.aspect_ratio}`)
  lines.push(
    `镜头：${p.shot_count} 个 · 预计 ${formatDuration(p.total_duration)}`
  )
  lines.push(`进度：${p.completed_shot_count}/${p.shot_count}`)
  lines.push('')
  lines.push('─'.repeat(28))

  p.shots.forEach((s) => {
    lines.push('')
    lines.push(`镜头 ${s.shot_number}：${s.shot_title}  [${SHOT_STATUS_LABEL[s.status]}]`)
    if (s.shot_description) lines.push(`  内容：${s.shot_description}`)
    const params: string[] = []
    if (s.shot_size) params.push(`景别 ${SHOT_SIZE_LABEL[s.shot_size]}`)
    if (s.camera_angle) params.push(`角度 ${ANGLE_LABEL[s.camera_angle]}`)
    if (s.movement) params.push(`运镜 ${MOVEMENT_LABEL[s.movement]}`)
    if (s.lens_choice) params.push(`焦段 ${LENS_LABEL[s.lens_choice]}`)
    if (s.lighting) params.push(`灯光 ${LIGHTING_LABEL[s.lighting]}`)
    if (s.sound) params.push(`声音 ${SOUND_LABEL[s.sound]}`)
    if (params.length) lines.push(`  参数：${params.join(' / ')}`)
    lines.push(`  时长：${formatDuration(s.duration)}`)
    if (s.location) lines.push(`  场地：${s.location}`)
    if (s.props?.length) lines.push(`  道具：${s.props.join('、')}`)
    if (s.gear?.length) lines.push(`  设备：${s.gear.join('、')}`)
    if (s.subtitle_note) lines.push(`  字幕：${s.subtitle_note}`)
    if (s.shooting_note) lines.push(`  备注：${s.shooting_note}`)
  })

  lines.push('')
  lines.push('─'.repeat(28))
  lines.push('由 HW拍摄教程 生成')
  return lines.join('\n')
}

/** 触发浏览器下载文本文件 */
export function downloadText(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
