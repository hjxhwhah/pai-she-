import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, EmptyState, GlassCard } from '@/components/ui'
import { useFavoriteStore } from '@/store/favoriteStore'
import { TEMPLATES } from '@/data/templates'
import { TECHNIQUES } from '@/data/techniques'
import { TECHNIQUE_CATEGORY_LABEL, PROJECT_TYPE_LABEL } from '@/constants/labels'

type Tab = 'templates' | 'techniques'

export function FavoritesPage() {
  const nav = useNavigate()
  const [tab, setTab] = useState<Tab>('templates')
  const templateIds = useFavoriteStore((s) => s.templateIds)
  const techniqueIds = useFavoriteStore((s) => s.techniqueIds)

  const favTemplates = templateIds
    .map((id) => TEMPLATES.find((t) => t.id === id))
    .filter(Boolean)
  const favTechniques = techniqueIds
    .map((id) => TECHNIQUES.find((t) => t.id === id))
    .filter(Boolean)

  return (
    <div className="pb-10">
      <TopBar title="我的收藏" />

      <div className="flex gap-2 px-4 py-3">
        {(
          [
            { id: 'templates', label: `模板 ${favTemplates.length}` },
            { id: 'techniques', label: `技法 ${favTechniques.length}` },
          ] as { id: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium border transition ${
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
        {tab === 'templates' &&
          (favTemplates.length === 0 ? (
            <EmptyState
              emoji="☆"
              title="还没有收藏模板"
              desc="在模板详情页点「收藏」即可加入这里"
            />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {favTemplates.map((t) => (
                <GlassCard
                  key={t!.id}
                  onClick={() => nav(`/template/${t!.id}`)}
                  className="overflow-hidden"
                >
                  <MediaPlaceholder
                    kind="image"
                    ratio="9/16"
                    label={t!.name}
                    rounded={false}
                    src={t!.cover_image_url}
                    className="!rounded-none"
                  />
                  <div className="p-2.5">
                    <p className="text-xs font-semibold line-clamp-2 min-h-[2rem]">
                      {t!.name}
                    </p>
                    <Badge tone="brand" className="mt-1">
                      {PROJECT_TYPE_LABEL[t!.project_type]}
                    </Badge>
                  </div>
                </GlassCard>
              ))}
            </div>
          ))}

        {tab === 'techniques' &&
          (favTechniques.length === 0 ? (
            <EmptyState
              emoji="☆"
              title="还没有收藏技法"
              desc="在技法详情页点右上角 ☆ 即可收藏"
            />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {favTechniques.map((t) => (
                <GlassCard
                  key={t!.id}
                  onClick={() => nav(`/technique/${t!.id}`)}
                  className="overflow-hidden"
                >
                  <MediaPlaceholder
                    kind="image"
                    ratio="4/3"
                    label={t!.name_cn}
                    rounded={false}
                    src={t!.cover_image_url}
                    className="!rounded-none"
                  />
                  <div className="p-2.5">
                    <p className="text-sm font-semibold truncate">
                      {t!.name_cn}
                    </p>
                    <Badge tone="brand" className="mt-1">
                      {TECHNIQUE_CATEGORY_LABEL[t!.category]}
                    </Badge>
                  </div>
                </GlassCard>
              ))}
            </div>
          ))}
      </div>
    </div>
  )
}
