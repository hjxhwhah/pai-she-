import { useNavigate } from 'react-router-dom'
import { Badge, GlassCard, SectionTitle } from '@/components/ui'
import { useProjectStore } from '@/store/projectStore'

interface ToolItem {
  to: string
  icon: string
  title: string
  desc: string
  tone?: 'success' | 'premium'
  badge?: string
  needProject?: boolean
}

const BASIC: ToolItem[] = [
  {
    to: '/tools/focal',
    icon: '🔭',
    title: '等效焦段换算器',
    desc: '手机倍率 → 电影镜头焦段，知道拍什么',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '/ai-generate',
    icon: '✨',
    title: 'AI 文本转分镜',
    desc: '粘贴文案，一键生成可拍镜头卡片',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '#subtitle',
    icon: '💬',
    title: '智能字幕',
    desc: '语音转文字 + 断行 + 样式 + 导出 SRT',
    tone: 'success',
    badge: '可用',
    needProject: true,
  },
]

const ADVANCED: ToolItem[] = [
  {
    to: '/guide/hitchcock',
    icon: '🌀',
    title: '希区柯克变焦',
    desc: '滑动变焦分步引导，拍出眩晕电影感',
    tone: 'premium',
    badge: '引导',
  },
  {
    to: '/guide/fake_oner',
    icon: '🎯',
    title: '伪一镜到底',
    desc: '遮挡/甩镜拼接，营造一镜穿越',
    tone: 'premium',
    badge: '引导',
  },
  {
    to: '/tools/sound-bridge',
    icon: '🎚️',
    title: '声桥 J-Cut / L-Cut',
    desc: '拖动滑块理解声画错位，过渡更顺',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '/tools/voice-enhance',
    icon: '🎙️',
    title: '人声增强',
    desc: '导入音频本地真实处理，可试听导出',
    tone: 'success',
    badge: '真实可用',
  },
  {
    to: '/tools/stop-motion',
    icon: '🧅',
    title: '洋葱皮定格动画',
    desc: '半透叠加上一帧，逐帧拍定格动画',
    tone: 'success',
    badge: '可用',
  },
]

// 现场拍摄工具
const ONSITE: ToolItem[] = [
  {
    to: '/tools/clapper',
    icon: '🎬',
    title: '数字场记板',
    desc: '记录场次/镜号/Take，带拍摄计时',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '/tools/golden-hour',
    icon: '🌅',
    title: '黄金时刻计算器',
    desc: '算日出日落与黄金/蓝调时刻',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '/tools/storage',
    icon: '💾',
    title: '存储与录制时长',
    desc: '按分辨率/帧率/编码算能拍多久，别拍到没空间',
    tone: 'success',
    badge: '可用',
  },
  {
    to: '/tools/packing',
    icon: '🎒',
    title: '打包清单',
    desc: '按项目汇总设备道具，出门对着勾',
    tone: 'success',
    badge: '可用',
  },
]

export function ToolsPage() {
  const nav = useNavigate()
  const projects = useProjectStore((s) => s.projects)

  const go = (t: ToolItem) => {
    if (t.to === '#subtitle') {
      if (projects.length === 0) {
        alert('请先创建一个项目，再使用智能字幕')
        nav('/templates')
        return
      }
      nav(`/subtitle/${projects[0].id}`)
      return
    }
    nav(t.to)
  }

  const renderCard = (t: ToolItem) => (
    <GlassCard
      key={t.title}
      onClick={() => go(t)}
      className="p-4 flex items-center gap-3.5"
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-[var(--color-surface-2)] shrink-0">
        {t.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold">{t.title}</p>
          {t.badge && <Badge tone={t.tone ?? 'default'}>{t.badge}</Badge>}
        </div>
        <p className="text-xs text-[var(--color-text-soft)] mt-0.5">{t.desc}</p>
      </div>
      <span className="text-[var(--color-text-dim)]">›</span>
    </GlassCard>
  )

  return (
    <div className="fade-up px-4">
      <div className="pt-4 pb-1">
        <h1 className="text-xl font-extrabold">拍摄工具</h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-0.5">
          解决拍摄现场的具体问题
        </p>
      </div>

      <SectionTitle title="基础工具" />
      <div className="space-y-3">{BASIC.map(renderCard)}</div>

      <SectionTitle title="进阶玩法" />
      <div className="space-y-3">{ADVANCED.map(renderCard)}</div>

      <SectionTitle title="现场拍摄" />
      <div className="space-y-3">{ONSITE.map(renderCard)}</div>

      <div className="h-6" />
    </div>
  )
}
