import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { ShotCardItem } from '@/components/ShotCardItem'
import { Badge, BrandButton, CardHead, GlassCard } from '@/components/ui'
import { UpgradeSheet } from '@/components/UpgradeSheet'
import { getTemplate } from '@/data/templates'
import { useProjectStore } from '@/store/projectStore'
import { useUserStore } from '@/store/userStore'
import { useFavoriteStore } from '@/store/favoriteStore'
import {
  PROJECT_TYPE_LABEL,
  DIFFICULTY_LABEL,
} from '@/constants/labels'
import { formatDuration } from '@/lib/utils'

export function TemplateDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const tpl = id ? getTemplate(id) : undefined
  const createFromTemplate = useProjectStore((s) => s.createFromTemplate)
  const isMember = useUserStore((s) => s.isMember)
  const [showUpgrade, setShowUpgrade] = useState(false)
  const isFav = useFavoriteStore((s) => s.isTemplateFav)
  const toggleFav = useFavoriteStore((s) => s.toggleTemplate)

  if (!tpl) {
    return (
      <div>
        <TopBar title="模板详情" />
        <p className="text-center text-sm text-[var(--color-text-dim)] py-20">
          模板不存在
        </p>
      </div>
    )
  }

  const handleCopy = () => {
    // 会员模板限制（PRD 16.1 / 16.2）
    if (tpl.is_premium && !isMember) {
      setShowUpgrade(true)
      return
    }
    const project = createFromTemplate(tpl)
    nav(`/project/${project.id}`)
  }

  return (
    <div className="pb-28">
      <TopBar title={tpl.name} />

      {/* 顶部完整示例视频 */}
      <div className="px-4 pt-3">
        <MediaPlaceholder
          kind="video"
          ratio="9/16"
          label={`${tpl.name} · 完整示例`}
          src={tpl.full_video_url}
          className="max-h-[52vh] mx-auto"
        />
      </div>

      <div className="px-4 fade-up">
        {/* 标题 + 标签 */}
        <h1 className="text-lg font-extrabold mt-4">{tpl.name}</h1>
        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          <Badge tone="brand">{PROJECT_TYPE_LABEL[tpl.project_type]}</Badge>
          <Badge tone={tpl.is_premium ? 'premium' : 'success'}>
            {DIFFICULTY_LABEL[tpl.difficulty]}
          </Badge>
          {tpl.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        {/* 关键信息 */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { k: '镜头数', v: `${tpl.shot_count}个` },
            { k: '成片时长', v: formatDuration(tpl.film_duration) },
            { k: '拍摄时长', v: `${tpl.shooting_duration}分钟` },
          ].map((x) => (
            <GlassCard key={x.k} className="py-2.5 text-center">
              <p className="text-sm font-bold text-[var(--color-brand)]">
                {x.v}
              </p>
              <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                {x.k}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* 最终效果说明 */}
        <GlassCard className="p-3.5 mt-4">
          <CardHead icon="🎯" title="最终效果" />
          <p className="text-xs text-[var(--color-text-soft)] leading-relaxed">
            {tpl.result_desc}
          </p>
          <p className="text-[11px] text-[var(--color-text-dim)] mt-2">
            适合场景：{tpl.scene_desc}
          </p>
        </GlassCard>

        {/* 所需道具/设备 */}
        <GlassCard className="p-3.5 mt-3">
          <CardHead icon="🎒" title="所需道具 / 设备" />
          <div className="flex items-center gap-1.5 flex-wrap">
            {tpl.gear.map((g) => (
              <Badge key={g}>{g}</Badge>
            ))}
          </div>
        </GlassCard>

        {/* 镜头列表 */}
        <h2 className="text-base font-bold mt-5 mb-3 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-[var(--color-brand)]" />
          镜头列表 ({tpl.shots.length})
        </h2>
        <div className="space-y-2.5">
          {tpl.shots.map((s) => (
            <ShotCardItem key={s.id} shot={s} />
          ))}
        </div>
      </div>

      {/* 底部固定操作栏 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe">
        <div className="flex gap-2.5">
          <button
            onClick={() => toggleFav(tpl.id)}
            className={`glass rounded-xl px-4 py-3 text-sm ${
              isFav(tpl.id)
                ? 'text-[var(--color-brand)]'
                : 'text-[var(--color-text-soft)]'
            }`}
          >
            {isFav(tpl.id) ? '★ 已收藏' : '☆ 收藏'}
          </button>
          <BrandButton className="flex-1" onClick={handleCopy}>
            {tpl.is_premium && !isMember ? '🔒 会员模板' : '复制为我的项目'}
          </BrandButton>
        </div>
      </div>

      <UpgradeSheet
        open={showUpgrade}
        reason="这是会员专属模板，升级后可使用全部模板"
        onClose={() => setShowUpgrade(false)}
      />
    </div>
  )
}
