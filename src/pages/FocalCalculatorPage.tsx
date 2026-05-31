import { useMemo, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { Badge, CardHead, GlassCard } from '@/components/ui'
import {
  calcPhone,
  calcCamera,
  PHONE_MULTS,
  SENSOR_CROP,
} from '@/lib/focal'

type DeviceKind = 'phone' | 'camera'

export function FocalCalculatorPage() {
  const [kind, setKind] = useState<DeviceKind>('phone')
  const [mult, setMult] = useState(2)
  const [focal, setFocal] = useState(35)
  const [cropIdx, setCropIdx] = useState(1)

  const result = useMemo(() => {
    return kind === 'phone'
      ? calcPhone(mult)
      : calcCamera(focal, SENSOR_CROP[cropIdx].factor)
  }, [kind, mult, focal, cropIdx])

  return (
    <div className="pb-10">
      <TopBar title="等效焦段换算器" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          这个焦段<span className="text-gradient">适合拍什么</span>？
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1">
          换算成全画幅等效焦段，告诉你推荐景别和注意事项
        </p>

        {/* 设备类型 */}
        <div className="flex gap-2 mt-4">
          {(['phone', 'camera'] as DeviceKind[]).map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition ${
                kind === k
                  ? 'btn-brand border-transparent'
                  : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
              }`}
            >
              {k === 'phone' ? '📱 手机倍率' : '📷 相机镜头'}
            </button>
          ))}
        </div>

        {/* 输入区 */}
        <GlassCard className="p-4 mt-3">
          {kind === 'phone' ? (
            <>
              <CardHead icon="🔢" title="选择手机倍率" />
              <div className="flex flex-wrap gap-2">
                {PHONE_MULTS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMult(m)}
                    className={`px-4 py-2 rounded-lg text-sm border transition ${
                      mult === m
                        ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                        : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
                    }`}
                  >
                    {m}x
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <CardHead icon="🔢" title="输入镜头信息" />
              <label className="block text-xs text-[var(--color-text-soft)] mb-1">
                实际焦距 (mm)
              </label>
              <input
                type="number"
                value={focal}
                onChange={(e) => setFocal(Number(e.target.value) || 0)}
                className="w-28 glass rounded-lg px-3 py-2 text-sm outline-none mb-3"
              />
              <label className="block text-xs text-[var(--color-text-soft)] mb-2">
                传感器类型
              </label>
              <div className="flex flex-wrap gap-2">
                {SENSOR_CROP.map((s, i) => (
                  <button
                    key={s.label}
                    onClick={() => setCropIdx(i)}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition ${
                      cropIdx === i
                        ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                        : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </GlassCard>

        {/* 结果 */}
        <GlassCard className="p-4 mt-3" glow>
          <p className="text-xs text-[var(--color-text-dim)]">全画幅等效焦段</p>
          <p className="text-2xl font-extrabold text-gradient mt-1">
            {result.equivalent}
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                适合拍摄
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.suitable.map((s) => (
                  <Badge key={s} tone="brand">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                推荐景别
              </p>
              <Badge tone="success">{result.shotSize}</Badge>
            </div>

            <div>
              <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                注意事项
              </p>
              <ul className="space-y-1">
                {result.notes.map((n) => (
                  <li
                    key={n}
                    className="text-xs text-[var(--color-text-soft)] flex gap-2"
                  >
                    <span className="text-[var(--color-brand)]">•</span>
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>

        <p className="text-[10px] text-[var(--color-text-dim)] mt-3 text-center">
          焦段为主流机型近似值，不同设备略有差异
        </p>
      </div>
    </div>
  )
}
