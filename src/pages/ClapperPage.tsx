import { useEffect, useRef, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { CardHead, GlassCard } from '@/components/ui'

// 数字场记板：现场记录 场次/镜号/Take + 拍摄计时
export function ClapperPage() {
  const [scene, setScene] = useState(1)
  const [shot, setShot] = useState(1)
  const [take, setTake] = useState(1)
  const [running, setRunning] = useState(false)
  const [ms, setMs] = useState(0)
  const startRef = useRef(0)
  const rafRef = useRef(0)

  // 计时器
  useEffect(() => {
    if (!running) return
    startRef.current = Date.now() - ms
    const tick = () => {
      setMs(Date.now() - startRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const fmt = (m: number) => {
    const total = Math.floor(m / 1000)
    const mm = String(Math.floor(total / 60)).padStart(2, '0')
    const ss = String(total % 60).padStart(2, '0')
    const cs = String(Math.floor((m % 1000) / 10)).padStart(2, '0')
    return { mm, ss, cs }
  }
  const time = fmt(ms)

  const stepper = (
    label: string,
    value: number,
    set: (n: number) => void
  ) => (
    <div className="flex-1">
      <p className="text-[11px] text-[var(--color-text-dim)] text-center mb-1.5">
        {label}
      </p>
      <div className="glass rounded-xl flex items-center justify-between px-2 py-2">
        <button
          onClick={() => set(Math.max(1, value - 1))}
          className="w-7 h-7 rounded-lg bg-[var(--color-surface-2)] text-sm"
        >
          −
        </button>
        <span className="text-xl font-extrabold text-value tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
        <button
          onClick={() => set(value + 1)}
          className="w-7 h-7 rounded-lg bg-[var(--color-surface-2)] text-sm"
        >
          ＋
        </button>
      </div>
    </div>
  )

  // 打板：take 自动 +1 并重置计时
  const clap = () => {
    setRunning(false)
    setMs(0)
    setTake((t) => t + 1)
    // 轻微震动反馈（移动端）
    if (navigator.vibrate) navigator.vibrate(40)
  }

  return (
    <div className="pb-10">
      <TopBar title="数字场记板" />

      <div className="px-4 pt-4 fade-up">
        {/* 场记板主体 */}
        <GlassCard className="overflow-hidden">
          {/* 斜纹顶条（仿真实场记板） */}
          <div
            className="h-8 w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, #f2f5f8 0 22px, #050709 22px 44px)',
            }}
          />
          <div className="p-4">
            <div className="flex gap-2.5">
              {stepper('场次 SCENE', scene, setScene)}
              {stepper('镜号 SHOT', shot, setShot)}
              {stepper('TAKE', take, setTake)}
            </div>

            {/* 计时 */}
            <div className="mt-5 text-center">
              <div className="text-5xl font-extrabold tabular-nums tracking-tight">
                <span className="text-value">{time.mm}</span>
                <span className="text-[var(--color-text-dim)]">:</span>
                <span className="text-value">{time.ss}</span>
                <span className="text-[var(--color-text-dim)] text-2xl">
                  .{time.cs}
                </span>
              </div>
            </div>

            {/* 控制 */}
            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => setRunning((r) => !r)}
                className={`flex-1 rounded-xl py-3 text-sm font-semibold ${
                  running
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'btn-brand'
                }`}
              >
                {running ? '⏸ 暂停' : '▶ 开始'}
              </button>
              <button
                onClick={() => {
                  setRunning(false)
                  setMs(0)
                }}
                className="glass rounded-xl px-5 py-3 text-sm"
              >
                归零
              </button>
            </div>

            <button
              onClick={clap}
              className="btn-teal w-full rounded-xl py-3.5 text-sm font-bold mt-2.5"
            >
              🎬 打板（Take +1）
            </button>
          </div>
        </GlassCard>

        <GlassCard className="p-3.5 mt-3">
          <CardHead icon="💡" title="怎么用" />
          <ul className="space-y-1.5">
            {[
              '每个新镜头前调好场次/镜号',
              '正式拍摄点「开始」计时，喊卡点「暂停」',
              '一条没过点「打板」，Take 自动 +1 并归零',
              '方便后期对素材、记录哪条是好的',
            ].map((t) => (
              <li
                key={t}
                className="text-xs text-[var(--color-text-soft)] flex gap-2"
              >
                <span className="text-[var(--color-brand)]">•</span>
                {t}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  )
}
