import { useMemo, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { CardHead, GlassCard } from '@/components/ui'
import { CITIES, getSunTimes, fmtTime } from '@/lib/sun'

export function GoldenHourPage() {
  const [cityIdx, setCityIdx] = useState(0)
  const [dateStr, setDateStr] = useState(
    () => new Date().toISOString().slice(0, 10)
  )

  const city = CITIES[cityIdx]
  const times = useMemo(() => {
    const d = new Date(dateStr + 'T12:00:00')
    return getSunTimes(d, city.lat, city.lng)
  }, [dateStr, city])

  const rows = [
    {
      icon: '🌅',
      label: '日出',
      value: fmtTime(times.sunrise),
      desc: '太阳跃出地平线',
    },
    {
      icon: '🌇',
      label: '日落',
      value: fmtTime(times.sunset),
      desc: '太阳沉入地平线',
    },
  ]

  const golden = [
    {
      icon: '🌄',
      label: '清晨黄金时刻',
      value: `${fmtTime(times.sunrise)} – ${fmtTime(times.goldenMorningEnd)}`,
      desc: '光线柔和金黄，适合人像/空镜',
    },
    {
      icon: '🌆',
      label: '黄昏黄金时刻',
      value: `${fmtTime(times.goldenEveningStart)} – ${fmtTime(times.sunset)}`,
      desc: '暖调长影，最出片的时段',
    },
  ]

  const blue = [
    {
      icon: '🌌',
      label: '清晨蓝调',
      value: `${fmtTime(times.blueMorning)} – ${fmtTime(times.sunrise)}`,
      desc: '冷蓝天光，城市/夜景过渡',
    },
    {
      icon: '🔵',
      label: '黄昏蓝调',
      value: `${fmtTime(times.sunset)} – ${fmtTime(times.blueEvening)}`,
      desc: '日落后冷蓝，灯光与天色平衡',
    },
  ]

  return (
    <div className="pb-10">
      <TopBar title="黄金时刻计算器" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          抓住<span className="text-gradient">最佳光线</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1">
          算好日出日落与黄金/蓝调时刻，户外拍摄不错过光
        </p>

        {/* 城市 + 日期 */}
        <GlassCard className="p-3.5 mt-4">
          <p className="text-xs text-[var(--color-text-soft)] mb-2">城市</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {CITIES.map((c, i) => (
              <button
                key={c.name}
                onClick={() => setCityIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs border transition ${
                  cityIdx === i
                    ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                    : 'text-[var(--color-text-soft)] border-[var(--color-line)] glass'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <p className="text-xs text-[var(--color-text-soft)] mb-2">日期</p>
          <input
            type="date"
            value={dateStr}
            onChange={(e) => setDateStr(e.target.value)}
            className="glass rounded-lg px-3 py-2 text-sm outline-none"
            style={{ colorScheme: 'dark' }}
          />
        </GlassCard>

        {times.polar ? (
          <GlassCard className="p-5 mt-3 text-center">
            <p className="text-sm">
              该日期此纬度处于{times.polar === 'day' ? '极昼' : '极夜'}，
              无常规日出日落
            </p>
          </GlassCard>
        ) : (
          <>
            {/* 日出日落 */}
            <GlassCard className="p-3.5 mt-3">
              <CardHead icon="☀️" title="日出日落" />
              {rows.map((r) => (
                <Row key={r.label} {...r} />
              ))}
            </GlassCard>

            {/* 黄金时刻 */}
            <GlassCard className="p-3.5 mt-3" glow>
              <CardHead icon="🌟" title="黄金时刻 Golden Hour" />
              {golden.map((r) => (
                <Row key={r.label} {...r} />
              ))}
            </GlassCard>

            {/* 蓝调时刻 */}
            <GlassCard className="p-3.5 mt-3">
              <CardHead icon="🌙" title="蓝调时刻 Blue Hour" />
              {blue.map((r) => (
                <Row key={r.label} {...r} />
              ))}
            </GlassCard>
          </>
        )}

        <p className="text-[10px] text-[var(--color-text-dim)] mt-3 text-center">
          基于经纬度天文估算，实际受地形/天气影响略有出入
        </p>
      </div>
    </div>
  )
}

function Row({
  icon,
  label,
  value,
  desc,
}: {
  icon: string
  label: string
  value: string
  desc: string
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[var(--color-line)] last:border-0">
      <span className="text-lg">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm">{label}</p>
        <p className="text-[11px] text-[var(--color-text-dim)]">{desc}</p>
      </div>
      <span className="text-sm font-semibold text-value tabular-nums shrink-0">
        {value}
      </span>
    </div>
  )
}
