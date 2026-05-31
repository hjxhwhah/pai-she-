import { useMemo, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { Badge, CardHead, GlassCard } from '@/components/ui'
import {
  calcRecording,
  fmtDuration,
  CODEC_LABEL,
  RESOLUTION_LABEL,
  FPS_OPTIONS,
  STORAGE_PRESETS,
  type Codec,
  type Resolution,
} from '@/lib/storage'

const RES_OPTIONS: Resolution[] = ['720p', '1080p', '4k']
const CODEC_OPTIONS: Codec[] = ['hevc', 'h264', 'prores']

export function StorageCalculatorPage() {
  const [res, setRes] = useState<Resolution>('1080p')
  const [fps, setFps] = useState(30)
  const [codec, setCodec] = useState<Codec>('hevc')
  const [storage, setStorage] = useState(128)

  const result = useMemo(
    () => calcRecording(res, fps, codec, storage),
    [res, fps, codec, storage]
  )

  // 反向估算：拍 N 分钟需要多少空间
  const planMinutes = [5, 15, 30, 60]

  return (
    <div className="pb-10">
      <TopBar title="存储与录制时长" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          这点空间<span className="text-gradient">能拍多久</span>？
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1">
          按分辨率、帧率、编码估算占用，出门前算好别拍到一半没空间
        </p>

        {/* 分辨率 */}
        <GlassCard className="p-4 mt-4">
          <CardHead icon="🎞️" title="分辨率" />
          <div className="flex gap-2">
            {RES_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRes(r)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition ${
                  res === r
                    ? 'btn-brand border-transparent'
                    : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
                }`}
              >
                {RESOLUTION_LABEL[r]}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* 帧率 */}
        <GlassCard className="p-4 mt-3">
          <CardHead icon="🎬" title="帧率 FPS" />
          <div className="flex flex-wrap gap-2">
            {FPS_OPTIONS.map((f) => (
              <button
                key={f}
                onClick={() => setFps(f)}
                className={`px-4 py-2 rounded-lg text-sm border transition ${
                  fps === f
                    ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                    : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
                }`}
              >
                {f} fps
              </button>
            ))}
          </div>
        </GlassCard>

        {/* 编码 */}
        <GlassCard className="p-4 mt-3">
          <CardHead icon="🧬" title="编码格式" />
          <div className="flex gap-2">
            {CODEC_OPTIONS.map((c) => (
              <button
                key={c}
                onClick={() => setCodec(c)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-medium border transition ${
                  codec === c
                    ? 'btn-brand border-transparent'
                    : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
                }`}
              >
                {CODEC_LABEL[c]}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* 可用存储 */}
        <GlassCard className="p-4 mt-3">
          <CardHead icon="💾" title="可用存储" />
          <div className="flex flex-wrap gap-2 mb-3">
            {STORAGE_PRESETS.map((g) => (
              <button
                key={g}
                onClick={() => setStorage(g)}
                className={`px-3.5 py-1.5 rounded-lg text-sm border transition ${
                  storage === g
                    ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                    : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
                }`}
              >
                {g >= 1000 ? `${g / 1000}T` : `${g}G`}
              </button>
            ))}
          </div>
          <label className="block text-[11px] text-[var(--color-text-dim)] mb-1">
            或手动输入（GB）
          </label>
          <input
            type="number"
            min={1}
            value={storage}
            onChange={(e) =>
              setStorage(Math.max(1, Number(e.target.value) || 0))
            }
            className="w-28 glass rounded-lg px-3 py-2 text-sm outline-none"
          />
        </GlassCard>

        {/* 结果 */}
        {result.available ? (
          <GlassCard className="p-4 mt-3" glow>
            <p className="text-xs text-[var(--color-text-dim)]">
              {storage >= 1000 ? `${storage / 1000}TB` : `${storage}GB`} 大约可录制
            </p>
            <p className="text-3xl font-extrabold text-gradient mt-1">
              {result.timeLabel}
            </p>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Stat label="码率" value={`${result.bitrate}`} unit="Mbps" />
              <Stat label="每分钟" value={`${result.mbPerMin}`} unit="MB" />
              <Stat label="每小时" value={`${result.gbPerHour}`} unit="GB" />
            </div>
          </GlassCard>
        ) : (
          <GlassCard className="p-5 mt-3 text-center">
            <p className="text-sm text-[var(--color-text-soft)]">
              {CODEC_LABEL[codec]} 不支持 {RESOLUTION_LABEL[res]}，
              请换 1080P 或 4K
            </p>
          </GlassCard>
        )}

        {/* 反向：拍 N 分钟需要多少空间 */}
        {result.available && (
          <GlassCard className="p-4 mt-3">
            <CardHead icon="📐" title="拍这么久要留多少空间" />
            <div className="space-y-1">
              {planMinutes.map((min) => {
                const gb = (result.mbPerMin * min) / 1000
                return (
                  <div
                    key={min}
                    className="flex items-center gap-3 py-2 border-b border-[var(--color-line)] last:border-0"
                  >
                    <span className="text-sm flex-1">拍 {min} 分钟成片素材</span>
                    <Badge tone="brand">
                      {gb >= 1
                        ? `${gb.toFixed(1)} GB`
                        : `${Math.round(gb * 1000)} MB`}
                    </Badge>
                  </div>
                )
              })}
            </div>
            <p className="text-[10px] text-[var(--color-text-dim)] mt-2">
              提示：实拍通常要拍 3-5 倍于成片的素材，记得留足余量
            </p>
          </GlassCard>
        )}

        {/* 满存储的对照表 */}
        {result.available && (
          <GlassCard className="p-4 mt-3">
            <CardHead icon="📊" title="各容量可录时长（当前设置）" />
            <div className="space-y-1">
              {STORAGE_PRESETS.map((g) => {
                const r = calcRecording(res, fps, codec, g)
                return (
                  <div
                    key={g}
                    className="flex items-center gap-3 py-2 border-b border-[var(--color-line)] last:border-0"
                  >
                    <span className="text-sm w-16 text-[var(--color-text-soft)]">
                      {g >= 1000 ? `${g / 1000} TB` : `${g} GB`}
                    </span>
                    <span className="flex-1 text-sm text-value font-medium tabular-nums">
                      {fmtDuration(r.totalSeconds)}
                    </span>
                  </div>
                )
              })}
            </div>
          </GlassCard>
        )}

        <p className="text-[10px] text-[var(--color-text-dim)] mt-3 text-center">
          码率为主流手机/相机近似值，实际受机型、HDR、防抖等影响
        </p>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  unit,
}: {
  label: string
  value: string
  unit: string
}) {
  return (
    <div className="glass rounded-xl p-2.5 text-center">
      <p className="text-[10px] text-[var(--color-text-dim)]">{label}</p>
      <p className="text-lg font-extrabold text-value tabular-nums leading-tight mt-0.5">
        {value}
      </p>
      <p className="text-[10px] text-[var(--color-text-dim)]">{unit}</p>
    </div>
  )
}
