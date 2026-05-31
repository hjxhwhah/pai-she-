import { useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { Badge, CardHead, GlassCard } from '@/components/ui'

type BridgeType = 'j_cut' | 'l_cut'

export function SoundBridgePage() {
  const [type, setType] = useState<BridgeType>('j_cut')
  // offset：声音相对画面切点的偏移量（-50% ~ +50%）
  const [offset, setOffset] = useState(20)

  const isJ = type === 'j_cut'

  return (
    <div className="pb-10">
      <TopBar title="声桥 · J-Cut / L-Cut" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          声音<span className="text-gradient">先走或后留</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1 leading-relaxed">
          拖动滑块直观理解声画错位，让镜头过渡更顺滑
        </p>

        {/* 类型切换 */}
        <div className="flex gap-2 mt-4">
          {(
            [
              { id: 'j_cut', label: 'J-Cut 声音先入' },
              { id: 'l_cut', label: 'L-Cut 声音延续' },
            ] as { id: BridgeType; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition ${
                type === t.id
                  ? 'btn-brand border-transparent'
                  : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 时间线可视化 */}
        <GlassCard className="p-4 mt-3">
          <CardHead icon="🎚️" title="时间线示意" />

          <TimelineTrack
            label="画面"
            color="rgba(53,224,212,0.35)"
            segments={[
              { label: '镜头 A', from: 0, to: 50 },
              { label: '镜头 B', from: 50, to: 100 },
            ]}
            marker={50}
          />

          {/* 声音轨：根据类型和 offset 决定切点 */}
          <TimelineTrack
            label="声音"
            color="rgba(255,200,60,0.4)"
            segments={
              isJ
                ? [
                    { label: '声音 A', from: 0, to: 50 - offset },
                    { label: '声音 B', from: 50 - offset, to: 100 },
                  ]
                : [
                    { label: '声音 A', from: 0, to: 50 + offset },
                    { label: '声音 B', from: 50 + offset, to: 100 },
                  ]
            }
            marker={50}
          />

          {/* 滑块 */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[var(--color-text-soft)]">
                {isJ ? '声音提前量' : '声音延续量'}
              </span>
              <span className="text-xs text-[var(--color-brand)] font-medium">
                {offset}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={45}
              value={offset}
              onChange={(e) => setOffset(Number(e.target.value))}
              className="w-full accent-[var(--color-brand)]"
            />
          </div>
        </GlassCard>

        {/* 说明 */}
        <GlassCard className="p-3.5 mt-3" glow>
          <div className="flex items-center gap-2 mb-2">
            <Badge tone="brand">{isJ ? 'J-Cut' : 'L-Cut'}</Badge>
            <span className="text-sm font-semibold">
              {isJ ? '下一镜的声音先进来' : '上一镜的声音延续过去'}
            </span>
          </div>
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {isJ
              ? '在画面切到镜头 B 之前，先听到镜头 B 的声音（如对话、环境声）。观众的听觉先一步进入新场景，过渡更自然，常用于对话和探店进门。'
              : '画面已经切到镜头 B，但镜头 A 的声音还在延续一会儿才停。情绪和氛围得以延续，常用于情绪独白与抒情段落。'}
          </p>
        </GlassCard>

        <GlassCard className="p-3.5 mt-3">
          <CardHead icon="🛠️" title="在剪辑软件里怎么做" />
          <ol className="space-y-2">
            {(isJ
              ? [
                  '把镜头 A、B 放在视频轨上相邻',
                  '解除 B 的音视频链接（取消编组）',
                  '把 B 的音频向左拖，让它早于画面出现',
                  '给重叠处的两段声音加短交叉淡化',
                ]
              : [
                  '把镜头 A、B 放在视频轨上相邻',
                  '解除 A 的音视频链接（取消编组）',
                  '把 A 的音频向右拖，延续到 B 画面之下',
                  '在 A 声音结尾加淡出，避免突兀',
                ]
            ).map((s, i) => (
              <li key={i} className="flex gap-2.5 text-xs">
                <span className="w-5 h-5 shrink-0 rounded-full bg-[rgba(53,224,212,0.14)] border border-[rgba(53,224,212,0.3)] text-[var(--color-brand)] flex items-center justify-center text-[10px] font-bold">
                  {i + 1}
                </span>
                <span className="text-[var(--color-text-soft)] pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </GlassCard>
      </div>
    </div>
  )
}

// 时间线轨道
function TimelineTrack({
  label,
  color,
  segments,
  marker,
}: {
  label: string
  color: string
  segments: { label: string; from: number; to: number }[]
  marker: number
}) {
  return (
    <div className="mb-3">
      <p className="text-[11px] text-[var(--color-text-dim)] mb-1">{label}</p>
      <div className="relative h-9 rounded-lg overflow-hidden bg-[var(--color-surface-2)]">
        {segments.map((seg, i) => {
          const width = Math.max(0, seg.to - seg.from)
          if (width <= 0) return null
          return (
            <div
              key={i}
              className="absolute top-0 h-full flex items-center justify-center text-[10px] text-[var(--color-text)] border-r border-black/30"
              style={{
                left: `${seg.from}%`,
                width: `${width}%`,
                background: color,
              }}
            >
              {width > 12 ? seg.label : ''}
            </div>
          )
        })}
        {/* 画面切点标记 */}
        <div
          className="absolute top-0 h-full w-0.5 bg-white"
          style={{ left: `${marker}%` }}
        />
      </div>
    </div>
  )
}
