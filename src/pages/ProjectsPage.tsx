import { useNavigate } from 'react-router-dom'
import { Badge, EmptyState, GlassCard, ProgressBar } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'
import {
  PROJECT_TYPE_EMOJI,
  PROJECT_TYPE_LABEL,
  PROJECT_STATUS_LABEL,
} from '@/constants/labels'
import { formatRelativeTime, progressPct } from '@/lib/utils'

export function ProjectsPage() {
  const nav = useNavigate()
  const projects = useProjectStore((s) => s.projects)
  const deleteProject = useProjectStore((s) => s.deleteProject)

  return (
    <div className="fade-up">
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold">我的项目</h1>
          <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
            共 {projects.length} 个项目
          </p>
        </div>
        <button
          onClick={() => nav('/create')}
          className="btn-brand rounded-xl px-3 py-2 text-xs"
        >
          ＋ 新建
        </button>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="还没有项目"
          desc="从模板一键复制，或用 AI 把文案变成分镜"
          action={
            <div className="flex gap-2">
              <button
                onClick={() => nav('/templates')}
                className="glass rounded-xl px-4 py-2.5 text-xs"
              >
                浏览模板
              </button>
              <button
                onClick={() => nav('/ai-generate')}
                className="btn-brand rounded-xl px-4 py-2.5 text-xs"
              >
                ✨ AI生成
              </button>
            </div>
          }
        />
      ) : (
        <div className="px-4 space-y-2.5">
          {projects.map((p) => {
            const pct = progressPct(p.completed_shot_count, p.shot_count)
            return (
              <GlassCard key={p.id} className="p-3">
                <div
                  className="flex items-center gap-3"
                  onClick={() => nav(`/project/${p.id}`)}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-[var(--color-surface-2)] shrink-0">
                    {PROJECT_TYPE_EMOJI[p.project_type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">
                        {p.project_name}
                      </p>
                      <Badge tone="brand">
                        {PROJECT_STATUS_LABEL[p.status]}
                      </Badge>
                    </div>
                    <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                      {PROJECT_TYPE_LABEL[p.project_type]} ·{' '}
                      {p.completed_shot_count}/{p.shot_count} 镜头 ·{' '}
                      {formatRelativeTime(p.updated_at)}
                    </p>
                    <div className="mt-2">
                      <ProgressBar pct={pct} />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-2.5">
                  <button
                    onClick={() => nav(`/project/${p.id}/checklist`)}
                    className="text-[11px] text-[var(--color-brand)] px-2 py-1"
                  >
                    拍摄清单
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`确定删除「${p.project_name}」？`))
                        deleteProject(p.id)
                    }}
                    className="text-[11px] text-[var(--color-text-dim)] px-2 py-1"
                  >
                    删除
                  </button>
                </div>
              </GlassCard>
            )
          })}
        </div>
      )}
      <div className="h-4" />
    </div>
  )
}
