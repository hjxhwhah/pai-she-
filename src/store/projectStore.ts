import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  UserProject,
  ShotCard,
  Template,
  ProjectType,
  AspectRatio,
  TargetPlatform,
  ShotStatus,
} from '@/types'
import { uid } from '@/lib/utils'

interface CreateProjectInput {
  project_name: string
  project_type: ProjectType
  target_platform?: TargetPlatform
  aspect_ratio: AspectRatio
  total_duration?: number
  style_tags?: string[]
}

interface ProjectState {
  projects: UserProject[]

  createProject: (input: CreateProjectInput) => UserProject
  createFromTemplate: (template: Template) => UserProject
  createFromShots: (
    input: CreateProjectInput,
    shots: ShotCard[]
  ) => UserProject
  deleteProject: (id: string) => void
  getProject: (id: string) => UserProject | undefined

  addShot: (projectId: string, shot: Partial<ShotCard>) => void
  updateShot: (projectId: string, shot: ShotCard) => void
  deleteShot: (projectId: string, shotId: string) => void
  reorderShots: (projectId: string, shots: ShotCard[]) => void
  setShotStatus: (projectId: string, shotId: string, status: ShotStatus) => void
}

function recompute(p: UserProject): UserProject {
  const shot_count = p.shots.length
  const completed_shot_count = p.shots.filter((s) => s.status === 'done').length
  const total_duration = p.shots.reduce((sum, s) => sum + (s.duration || 0), 0)
  let status: UserProject['status'] = 'draft'
  if (completed_shot_count > 0 && completed_shot_count < shot_count)
    status = 'shooting'
  if (shot_count > 0 && completed_shot_count === shot_count) status = 'completed'
  return {
    ...p,
    shot_count,
    completed_shot_count,
    total_duration,
    status,
    updated_at: new Date().toISOString(),
  }
}

function cloneShot(shot: ShotCard, index: number): ShotCard {
  return {
    ...shot,
    id: uid('shot'),
    shot_number: index + 1,
    status: 'todo',
    // 复制模板时清空用户自己拍的素材
    user_reference_image_url: undefined,
    user_uploaded_clip_url: undefined,
  }
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projects: [],

      createProject: (input) => {
        const now = new Date().toISOString()
        const project: UserProject = {
          id: uid('proj'),
          user_id: 'local',
          project_name: input.project_name,
          project_type: input.project_type,
          target_platform: input.target_platform,
          aspect_ratio: input.aspect_ratio,
          total_duration: input.total_duration ?? 0,
          shot_count: 0,
          completed_shot_count: 0,
          status: 'draft',
          style_tags: input.style_tags ?? [],
          shots: [],
          created_at: now,
          updated_at: now,
        }
        set((s) => ({ projects: [project, ...s.projects] }))
        return project
      },

      createFromTemplate: (template) => {
        const now = new Date().toISOString()
        const project: UserProject = {
          id: uid('proj'),
          user_id: 'local',
          project_name: template.name,
          project_type: template.project_type,
          aspect_ratio: '9:16',
          total_duration: template.film_duration,
          shot_count: template.shots.length,
          completed_shot_count: 0,
          status: 'draft',
          style_tags: template.tags,
          shots: template.shots.map(cloneShot),
          created_at: now,
          updated_at: now,
        }
        set((s) => ({ projects: [project, ...s.projects] }))
        return project
      },

      createFromShots: (input, shots) => {
        const base = get().createProject(input)
        const numbered = shots.map((s, i) => ({
          ...s,
          id: uid('shot'),
          project_id: base.id,
          shot_number: i + 1,
          status: 'todo' as ShotStatus,
        }))
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === base.id ? recompute({ ...p, shots: numbered }) : p
          ),
        }))
        return get().getProject(base.id)!
      },

      deleteProject: (id) =>
        set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

      getProject: (id) => get().projects.find((p) => p.id === id),

      addShot: (projectId, shot) =>
        set((s) => ({
          projects: s.projects.map((p) => {
            if (p.id !== projectId) return p
            const newShot: ShotCard = {
              id: uid('shot'),
              project_id: projectId,
              shot_number: p.shots.length + 1,
              shot_title: shot.shot_title ?? '新镜头',
              shot_description: shot.shot_description ?? '',
              duration: shot.duration ?? 3,
              status: 'todo',
              ...shot,
            }
            return recompute({ ...p, shots: [...p.shots, newShot] })
          }),
        })),

      updateShot: (projectId, shot) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? recompute({
                  ...p,
                  shots: p.shots.map((x) => (x.id === shot.id ? shot : x)),
                })
              : p
          ),
        })),

      deleteShot: (projectId, shotId) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? recompute({
                  ...p,
                  shots: p.shots
                    .filter((x) => x.id !== shotId)
                    .map((x, i) => ({ ...x, shot_number: i + 1 })),
                })
              : p
          ),
        })),

      reorderShots: (projectId, shots) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? recompute({
                  ...p,
                  shots: shots.map((x, i) => ({ ...x, shot_number: i + 1 })),
                })
              : p
          ),
        })),

      setShotStatus: (projectId, shotId, status) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? recompute({
                  ...p,
                  shots: p.shots.map((x) =>
                    x.id === shotId ? { ...x, status } : x
                  ),
                })
              : p
          ),
        })),
    }),
    { name: 'hw-projects' }
  )
)
