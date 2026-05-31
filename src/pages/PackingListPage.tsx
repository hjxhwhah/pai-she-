import { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { Badge, EmptyState, GlassCard, ProgressBar } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'
import { progressPct } from '@/lib/utils'

// 出门打包清单：从项目所有镜头汇总道具/设备 + 通用基础装备，逐项打勾
const BASE_GEAR = ['手机 / 相机', '充电宝', '存储卡', '三脚架 / 稳定器']

export function PackingListPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const projects = useProjectStore((s) => s.projects)
  const project = id ? projects.find((p) => p.id === id) : projects[0]

  // 汇总该项目所有镜头的 props + gear，去重
  const items = useMemo(() => {
    if (!project) return []
    const set = new Set<string>(BASE_GEAR)
    project.shots.forEach((s) => {
      s.props?.forEach((p) => set.add(p))
      s.gear?.forEach((g) => set.add(g))
      if (s.lighting && s.lighting !== 'natural') set.add('补光灯')
      if (s.sound === 'dialogue' || s.sound === 'l_cut' || s.sound === 'j_cut')
        set.add('收音麦克风')
    })
    return [...set]
  }, [project])

  const [checked, setChecked] = useState<Set<string>>(new Set())
  const toggle = (item: string) =>
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(item) ? next.delete(item) : next.add(item)
      return next
    })

  if (!project) {
    return (
      <div>
        <TopBar title="打包清单" />
        <EmptyState
          title="还没有项目"
          desc="先创建一个项目，这里会自动汇总要带的设备道具"
          action={
            <button
              onClick={() => nav('/templates')}
              className="btn-brand rounded-xl px-4 py-2.5 text-xs"
            >
              浏览模板
            </button>
          }
        />
      </div>
    )
  }

  const pct = progressPct(checked.size, items.length)

  return (
    <div className="pb-10">
      <TopBar title="打包清单" />

      {/* 项目选择 */}
      <div className="px-4 pt-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => nav(`/tools/packing/${p.id}`)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs border transition ${
                p.id === project.id
                  ? 'btn-brand border-transparent'
                  : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
              }`}
            >
              {p.project_name}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-3 fade-up">
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold">{project.project_name}</span>
            <Badge tone="brand">
              {checked.size}/{items.length} 已打包
            </Badge>
          </div>
          <ProgressBar pct={pct} />
        </GlassCard>

        <div className="mt-3 space-y-2">
          {items.map((item) => {
            const done = checked.has(item)
            return (
              <GlassCard
                key={item}
                className={`p-3 flex items-center gap-3 ${
                  done ? 'opacity-55' : ''
                }`}
                onClick={() => toggle(item)}
              >
                <span
                  className={`w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center ${
                    done
                      ? 'btn-brand border-transparent'
                      : 'border-[var(--color-line)]'
                  }`}
                >
                  {done && <span className="text-[11px]">✓</span>}
                </span>
                <span
                  className={`text-sm flex-1 ${done ? 'line-through' : ''}`}
                >
                  {item}
                </span>
              </GlassCard>
            )
          })}
        </div>

        {pct === 100 && (
          <GlassCard className="p-4 mt-3 text-center" glow>
            <p className="text-2xl mb-1">🎒</p>
            <p className="text-sm font-semibold">都带齐了，出发吧！</p>
          </GlassCard>
        )}

        <p className="text-[10px] text-[var(--color-text-dim)] mt-3 text-center">
          清单根据项目镜头里的道具/设备/灯光/收音自动汇总
        </p>
      </div>
    </div>
  )
}
