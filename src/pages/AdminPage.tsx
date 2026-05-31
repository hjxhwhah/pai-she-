import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { Badge, CardHead, GlassCard } from '@/components/ui'
import { TEMPLATES } from '@/data/templates'
import { TECHNIQUES } from '@/data/techniques'
import { useProjectStore } from '@/store/projectStore'
import { hasRealAsset } from '@/lib/assets'
import {
  PROJECT_TYPE_LABEL,
  TECHNIQUE_CATEGORY_LABEL,
  DIFFICULTY_LABEL,
} from '@/constants/labels'

type Tab = 'overview' | 'templates' | 'techniques' | 'projects'

// 统计某对象的真实素材就位情况（演示图不计入）
function assetStatus(baseNames: string[]) {
  const total = baseNames.length
  const ready = baseNames.filter((n) => hasRealAsset(n)).length
  return { ready, total }
}

// 模板需要的真实素材基础名
function tplAssetNames(t: (typeof TEMPLATES)[number]): string[] {
  return [
    `${t.id}_cover`,
    `${t.id}_full`,
    ...t.shots.map((_, i) => `${t.id}_s${i + 1}_img`),
  ]
}

// 技法需要的真实素材基础名
function techAssetNames(t: (typeof TECHNIQUES)[number]): string[] {
  return [`${t.id}_cover`, `${t.id}_demo`, `${t.id}_bad`, `${t.id}_good`]
}

export function AdminPage() {
  const nav = useNavigate()
  const [tab, setTab] = useState<Tab>('overview')
  const projects = useProjectStore((s) => s.projects)

  // 全局素材统计（只算真实素材）
  const tplStat = assetStatus(TEMPLATES.flatMap(tplAssetNames))
  const techStat = assetStatus(TECHNIQUES.flatMap(techAssetNames))

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: '总览' },
    { id: 'templates', label: '模板' },
    { id: 'techniques', label: '技法' },
    { id: 'projects', label: '用户项目' },
  ]

  return (
    <div className="pb-10">
      <TopBar title="内容后台" />

      {/* Tab */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
              tab === t.id
                ? 'btn-brand border-transparent'
                : 'glass text-[var(--color-text-soft)] border-[var(--color-line)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="px-4 fade-up">
        {tab === 'overview' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <GlassCard className="p-4">
                <p className="text-2xl font-extrabold text-[var(--color-brand)]">
                  {TEMPLATES.length}
                </p>
                <p className="text-xs text-[var(--color-text-dim)]">模板总数</p>
              </GlassCard>
              <GlassCard className="p-4">
                <p className="text-2xl font-extrabold text-[var(--color-brand)]">
                  {TECHNIQUES.length}
                </p>
                <p className="text-xs text-[var(--color-text-dim)]">技法总数</p>
              </GlassCard>
            </div>

            <GlassCard className="p-3.5">
              <CardHead icon="🖼️" title="素材就位进度" />
              <AssetBar
                label="模板素材（封面+完整片+镜头图）"
                ready={tplStat.ready}
                total={tplStat.total}
              />
              <AssetBar
                label="技法素材（封面+示范+对错图）"
                ready={techStat.ready}
                total={techStat.total}
              />
              <p className="text-[10px] text-[var(--color-text-dim)] mt-2">
                把素材按命名放进 src/assets/media 即自动统计，命名规则见该目录 README
              </p>
            </GlassCard>
          </div>
        )}

        {tab === 'templates' && (
          <div className="space-y-2">
            {TEMPLATES.map((t) => {
              const st = assetStatus(tplAssetNames(t))
              return (
                <GlassCard
                  key={t.id}
                  className="p-3 flex items-center gap-3"
                  onClick={() => nav(`/template/${t.id}`)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">{t.name}</p>
                      {t.is_premium && <Badge tone="premium">会员</Badge>}
                    </div>
                    <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                      {PROJECT_TYPE_LABEL[t.project_type]} · {t.shot_count}镜 ·{' '}
                      {DIFFICULTY_LABEL[t.difficulty]}
                    </p>
                  </div>
                  <Badge tone={st.ready === st.total ? 'success' : 'warn'}>
                    素材 {st.ready}/{st.total}
                  </Badge>
                </GlassCard>
              )
            })}
          </div>
        )}

        {tab === 'techniques' && (
          <div className="space-y-2">
            {TECHNIQUES.map((t) => {
              const st = assetStatus(techAssetNames(t))
              return (
                <GlassCard
                  key={t.id}
                  className="p-3 flex items-center gap-3"
                  onClick={() => nav(`/technique/${t.id}`)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">
                        {t.name_cn}
                      </p>
                      <span className="text-[10px] text-[var(--color-text-dim)]">
                        {t.name_en}
                      </span>
                    </div>
                    <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                      {TECHNIQUE_CATEGORY_LABEL[t.category]} ·{' '}
                      {t.is_published ? '已上架' : '未上架'}
                    </p>
                  </div>
                  <Badge tone={st.ready === st.total ? 'success' : 'warn'}>
                    素材 {st.ready}/{st.total}
                  </Badge>
                </GlassCard>
              )
            })}
          </div>
        )}

        {tab === 'projects' && (
          <div className="space-y-2">
            {projects.length === 0 ? (
              <p className="text-center text-sm text-[var(--color-text-dim)] py-16">
                暂无用户项目（本地数据，仅供管理员只读查看）
              </p>
            ) : (
              projects.map((p) => (
                <GlassCard key={p.id} className="p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold truncate">
                      {p.project_name}
                    </p>
                    <Badge tone="brand">
                      {p.completed_shot_count}/{p.shot_count}
                    </Badge>
                  </div>
                  <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                    {PROJECT_TYPE_LABEL[p.project_type]} · {p.status}
                  </p>
                </GlassCard>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function AssetBar({
  label,
  ready,
  total,
}: {
  label: string
  ready: number
  total: number
}) {
  const pct = total ? Math.round((ready / total) * 100) : 0
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-[var(--color-text-soft)]">{label}</span>
        <span className="text-xs text-[var(--color-brand)]">
          {ready}/{total}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[var(--color-surface-2)] overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background:
              'linear-gradient(90deg, var(--color-brand), var(--color-brand-deep))',
          }}
        />
      </div>
    </div>
  )
}
