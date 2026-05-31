import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { BrandButton, CardHead, GlassCard } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'
import type { ShotCard } from '@/types'
import {
  SHOT_SIZE_LABEL,
  ANGLE_LABEL,
  MOVEMENT_LABEL,
  LENS_LABEL,
  LIGHTING_LABEL,
  SOUND_LABEL,
  FRAMING_LABEL,
} from '@/constants/labels'

// 通用单选组
function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value?: T
  options: Record<string, string>
  onChange: (v: T | undefined) => void
}) {
  return (
    <div className="mb-4">
      <p className="text-xs text-[var(--color-text-soft)] mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(options) as T[]).map((k) => (
          <button
            key={k}
            onClick={() => onChange(value === k ? undefined : k)}
            className={`px-3 py-1.5 rounded-lg text-xs border transition ${
              value === k
                ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
            }`}
          >
            {options[k]}
          </button>
        ))}
      </div>
    </div>
  )
}

export function ShotEditPage() {
  const { id, shotId } = useParams()
  const nav = useNavigate()
  const project = useProjectStore((s) => s.projects.find((p) => p.id === id))
  const updateShot = useProjectStore((s) => s.updateShot)
  const deleteShot = useProjectStore((s) => s.deleteShot)

  const original = project?.shots.find((s) => s.id === shotId)
  const [draft, setDraft] = useState<ShotCard | undefined>(original)

  if (!project || !draft) {
    return (
      <div>
        <TopBar title="编辑镜头" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          镜头不存在
        </p>
      </div>
    )
  }

  const set = <K extends keyof ShotCard>(key: K, val: ShotCard[K]) =>
    setDraft({ ...draft, [key]: val })

  const handleSave = () => {
    updateShot(project.id, draft)
    nav(-1)
  }

  return (
    <div className="pb-28">
      <TopBar
        title={`镜头 ${draft.shot_number}`}
        right={
          <button
            onClick={() => {
              if (confirm('删除这个镜头？')) {
                deleteShot(project.id, draft.id)
                nav(-1)
              }
            }}
            className="text-xs text-[var(--color-accent)]"
          >
            删除
          </button>
        }
      />

      <div className="px-4 pt-3 space-y-3 fade-up">
        {/* 示例 / 参考图 */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[11px] text-[var(--color-text-dim)] mb-1.5">
              示例画面
            </p>
            <MediaPlaceholder
              kind="image"
              ratio="9/16"
              label="示例图"
              src={draft.example_image_url}
            />
          </div>
          <div>
            <p className="text-[11px] text-[var(--color-text-dim)] mb-1.5">
              我拍的素材
            </p>
            <MediaPlaceholder
              kind="video"
              ratio="9/16"
              label="上传我的片段"
              src={draft.user_uploaded_clip_url}
            />
          </div>
        </div>

        {/* 基础信息 */}
        <GlassCard className="p-3.5">
          <CardHead icon="✏️" title="基础信息" />
          <label className="block text-xs text-[var(--color-text-soft)] mb-1">
            镜头名称
          </label>
          <input
            value={draft.shot_title}
            onChange={(e) => set('shot_title', e.target.value)}
            className="w-full glass rounded-lg px-3 py-2 text-sm outline-none mb-3"
          />
          <label className="block text-xs text-[var(--color-text-soft)] mb-1">
            拍摄内容
          </label>
          <textarea
            value={draft.shot_description}
            onChange={(e) => set('shot_description', e.target.value)}
            rows={2}
            className="w-full glass rounded-lg px-3 py-2 text-sm outline-none resize-none mb-3"
          />
          <label className="block text-xs text-[var(--color-text-soft)] mb-1">
            时长（秒）
          </label>
          <input
            type="number"
            min={1}
            value={draft.duration}
            onChange={(e) => set('duration', Number(e.target.value) || 0)}
            className="w-24 glass rounded-lg px-3 py-2 text-sm outline-none"
          />
        </GlassCard>

        {/* 拍摄参数 */}
        <GlassCard className="p-3.5">
          <CardHead icon="🎥" title="拍摄参数" />
          <OptionGroup
            label="景别"
            value={draft.shot_size}
            options={SHOT_SIZE_LABEL}
            onChange={(v) => set('shot_size', v)}
          />
          <OptionGroup
            label="框景"
            value={draft.framing}
            options={FRAMING_LABEL}
            onChange={(v) => set('framing', v)}
          />
          <OptionGroup
            label="角度"
            value={draft.camera_angle}
            options={ANGLE_LABEL}
            onChange={(v) => set('camera_angle', v)}
          />
          <OptionGroup
            label="焦段"
            value={draft.lens_choice}
            options={LENS_LABEL}
            onChange={(v) => set('lens_choice', v)}
          />
          <OptionGroup
            label="运镜"
            value={draft.movement}
            options={MOVEMENT_LABEL}
            onChange={(v) => set('movement', v)}
          />
          <OptionGroup
            label="灯光"
            value={draft.lighting}
            options={LIGHTING_LABEL}
            onChange={(v) => set('lighting', v)}
          />
          <OptionGroup
            label="声音"
            value={draft.sound}
            options={SOUND_LABEL}
            onChange={(v) => set('sound', v)}
          />
        </GlassCard>

        {/* 执行信息 */}
        <GlassCard className="p-3.5">
          <CardHead icon="📋" title="执行信息" />
          {[
            { k: 'location' as const, label: '场地', ph: '例如：店内吧台' },
            { k: 'talent' as const, label: '出镜', ph: '例如：主播 / 模特' },
            { k: 'subtitle_note' as const, label: '字幕提示', ph: '例如：参数花字' },
            { k: 'shooting_note' as const, label: '拍摄备注', ph: '现场注意事项' },
          ].map((f) => (
            <div key={f.k} className="mb-3">
              <label className="block text-xs text-[var(--color-text-soft)] mb-1">
                {f.label}
              </label>
              <input
                value={(draft[f.k] as string) ?? ''}
                onChange={(e) => set(f.k, e.target.value)}
                placeholder={f.ph}
                className="w-full glass rounded-lg px-3 py-2 text-sm outline-none placeholder:text-[var(--color-text-dim)]"
              />
            </div>
          ))}
        </GlassCard>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe flex gap-2.5">
        <button
          onClick={() => nav(-1)}
          className="glass rounded-xl px-5 py-3 text-sm"
        >
          取消
        </button>
        <BrandButton className="flex-1" onClick={handleSave}>
          保存镜头
        </BrandButton>
      </div>
    </div>
  )
}
