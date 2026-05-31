import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, BrandButton, CardHead, GlassCard } from '@/components/ui'
import { UpgradeSheet } from '@/components/UpgradeSheet'
import { useUserStore, FREE_LIMITS } from '@/store/userStore'
import { useProjectStore } from '@/store/projectStore'
import { AI_COST } from '@/constants/ai'

export function ProfilePage() {
  const nav = useNavigate()
  const isMember = useUserStore((s) => s.isMember)
  const aiPoints = useUserStore((s) => s.aiPoints)
  const downgrade = useUserStore((s) => s.downgrade)
  const addPoints = useUserStore((s) => s.addPoints)
  const adminMode = useUserStore((s) => s.adminMode)
  const toggleAdmin = useUserStore((s) => s.toggleAdmin)
  const projectCount = useProjectStore((s) => s.projects.length)
  const [showUpgrade, setShowUpgrade] = useState(false)

  return (
    <div className="fade-up px-4 pb-6">
      <div className="pt-4 pb-3">
        <h1 className="text-xl font-extrabold">我的</h1>
      </div>

      {/* 会员卡 */}
      <GlassCard className="p-4" glow={isMember}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-[var(--color-surface-2)]">
            {isMember ? '👑' : '🎬'}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold">本地用户</p>
              <Badge tone={isMember ? 'premium' : 'default'}>
                {isMember ? 'HW 会员' : '免费版'}
              </Badge>
            </div>
            <p className="text-[11px] text-[var(--color-text-dim)] mt-0.5">
              {isMember
                ? '已解锁全部功能'
                : `免费版：${FREE_LIMITS.maxProjects}个项目 · 每项目${FREE_LIMITS.maxShotsPerProject}镜头`}
            </p>
          </div>
        </div>

        {!isMember && (
          <BrandButton
            className="w-full mt-4"
            onClick={() => setShowUpgrade(true)}
          >
            升级会员，解锁全部
          </BrandButton>
        )}
        {isMember && (
          <button
            onClick={downgrade}
            className="w-full mt-4 glass rounded-xl py-2.5 text-xs text-[var(--color-text-soft)]"
          >
            退出会员（演示用）
          </button>
        )}
      </GlassCard>

      {/* AI 点数 */}
      <GlassCard className="p-4 mt-3">
        <CardHead icon="⚡" title="AI 点数" />
        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-extrabold text-gradient">
              {isMember ? '∞' : aiPoints}
            </p>
            <p className="text-[11px] text-[var(--color-text-dim)]">
              {isMember ? '会员不消耗点数' : '剩余可用点数'}
            </p>
          </div>
          {!isMember && (
            <button
              onClick={() => addPoints(10)}
              className="glass rounded-xl px-4 py-2 text-xs"
            >
              ＋ 充值 10 点（演示）
            </button>
          )}
        </div>
        <div className="mt-3 pt-3 border-t border-[var(--color-line)] space-y-1.5">
          {[
            ['AI 生成分镜', AI_COST.generateStoryboard],
            ['AI 优化分镜', AI_COST.optimizeStoryboard],
            ['AI 拍摄建议', AI_COST.shootingAdvice],
            ['AI 字幕翻译', AI_COST.subtitleTranslate],
          ].map(([k, v]) => (
            <div
              key={k as string}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="text-[var(--color-text-soft)]">{k}</span>
              <span className="text-[var(--color-text-dim)]">{v} 点 / 次</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 我的收藏入口 */}
      <GlassCard
        className="p-4 mt-3 flex items-center gap-3"
        onClick={() => nav('/favorites')}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-[var(--color-surface-2)] shrink-0">
          ★
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">我的收藏</p>
          <p className="text-[11px] text-[var(--color-text-dim)]">
            收藏的模板和技法
          </p>
        </div>
        <span className="text-[var(--color-text-dim)]">›</span>
      </GlassCard>

      {/* 数据统计 */}
      <GlassCard className="p-4 mt-3">
        <CardHead icon="📊" title="我的数据" />
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--color-text-soft)]">已创建项目</span>
          <span className="font-semibold">
            {projectCount}
            {!isMember && (
              <span className="text-[var(--color-text-dim)] text-xs">
                {' '}
                / {FREE_LIMITS.maxProjects}
              </span>
            )}
          </span>
        </div>
      </GlassCard>

      {/* 管理后台入口 */}
      <GlassCard className="p-4 mt-3">
        <CardHead icon="🛠️" title="内容管理" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">管理员模式</p>
            <p className="text-[11px] text-[var(--color-text-dim)]">
              查看模板/技法素材就位情况
            </p>
          </div>
          <button
            onClick={() => toggleAdmin()}
            className={`relative w-12 h-6 rounded-full transition ${
              adminMode ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-surface-2)]'
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${
                adminMode ? 'left-6' : 'left-0.5'
              }`}
            />
          </button>
        </div>
        {adminMode && (
          <button
            onClick={() => nav('/admin')}
            className="w-full mt-3 btn-brand rounded-xl py-2.5 text-sm"
          >
            进入内容后台
          </button>
        )}
      </GlassCard>

      <UpgradeSheet open={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </div>
  )
}
