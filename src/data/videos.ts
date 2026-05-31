import { asset } from '@/lib/assets'

export type VideoCategory = 'case' | 'tutorial' | 'bts' | 'inspiration'

export interface VideoItem {
  id: string
  title: string
  category: VideoCategory
  desc: string
  tags: string[]
  duration: number // 秒
  author?: string
  is_premium?: boolean
}

export const VIDEO_CATEGORY_LABEL: Record<VideoCategory, string> = {
  case: '成片案例',
  tutorial: '技巧教学',
  bts: '幕后花絮',
  inspiration: '灵感速览',
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'case',
  'tutorial',
  'bts',
  'inspiration',
]

// 初始视频条目（封面/视频文件放进 src/assets/media 自动接入）
// 命名约定：封面 vid_xxx_cover.jpg；视频 vid_xxx.mp4
export const VIDEOS: VideoItem[] = [
  // ===== 成片案例 =====
  {
    id: 'vid_case_coffee',
    title: '咖啡店探店·完整成片',
    category: 'case',
    desc: '30秒咖啡店探店成片，含遮挡转场、拉花特写、试喝反应。',
    tags: ['探店', '转场', '高级感'],
    duration: 30,
    author: 'HW 官方',
  },
  {
    id: 'vid_case_lipstick',
    title: '口红广告·高级感成片',
    category: 'case',
    desc: '低调光英雄镜头 + 膏体微距 + 嘴唇特写的产品广告范例。',
    tags: ['产品', '微距', '电影感'],
    duration: 28,
    author: 'HW 官方',
    is_premium: true,
  },
  {
    id: 'vid_case_drama',
    title: '情侣争吵·短剧片段',
    category: 'case',
    desc: 'A型对峙 + 过肩正反打 + 情绪特写的短剧示范。',
    tags: ['短剧', '过肩', '180度'],
    duration: 45,
    author: 'HW 官方',
    is_premium: true,
  },
  {
    id: 'vid_case_travel',
    title: '一镜到底穿越·旅行片',
    category: 'case',
    desc: '遮挡切口 + 甩镜拼接做出的伪一镜到底穿越效果。',
    tags: ['旅行', '一镜到底', '转场'],
    duration: 25,
    author: 'HW 官方',
  },

  // ===== 技巧教学 =====
  {
    id: 'vid_tut_dolly_zoom',
    title: '3分钟学会希区柯克变焦',
    category: 'tutorial',
    desc: '手把手讲解推近+反向变焦的配合，附常见错误。',
    tags: ['运镜', '进阶'],
    duration: 180,
    author: 'HW 教学',
  },
  {
    id: 'vid_tut_lighting',
    title: '一盏灯拍出电影感暗侧光',
    category: 'tutorial',
    desc: '只用一盏灯 + 反光板，打出高级的暗侧光人像。',
    tags: ['灯光', '人像'],
    duration: 240,
    author: 'HW 教学',
  },
  {
    id: 'vid_tut_transition',
    title: '5个手机就能拍的无缝转场',
    category: 'tutorial',
    desc: '遮挡、甩镜、匹配剪辑等实用转场逐个拆解。',
    tags: ['转场', '剪辑'],
    duration: 300,
    author: 'HW 教学',
  },
  {
    id: 'vid_tut_compose',
    title: '构图入门：三分法与引导线',
    category: 'tutorial',
    desc: '用生活场景演示最常用的两种构图法。',
    tags: ['构图', '新手'],
    duration: 200,
    author: 'HW 教学',
  },

  // ===== 幕后花絮 =====
  {
    id: 'vid_bts_coffee',
    title: '咖啡店探店·拍摄现场',
    category: 'bts',
    desc: '看看那条30秒成片背后是怎么布机位和走位的。',
    tags: ['现场', '探店'],
    duration: 120,
    author: 'HW 官方',
  },
  {
    id: 'vid_bts_product',
    title: '产品广告·布光全过程',
    category: 'bts',
    desc: '从黑场到成片，硬光+轮廓光一步步搭建。',
    tags: ['布光', '产品'],
    duration: 150,
    author: 'HW 官方',
    is_premium: true,
  },

  // ===== 灵感速览 =====
  {
    id: 'vid_insp_color',
    title: '低饱和情绪色调·灵感合辑',
    category: 'inspiration',
    desc: '一组低饱和、电影感画面的快剪灵感。',
    tags: ['调色', '情绪'],
    duration: 40,
  },
  {
    id: 'vid_insp_motion',
    title: '高级运镜·灵感合辑',
    category: 'inspiration',
    desc: '环绕、跟拍、Speed Ramp 等运镜的精彩片段。',
    tags: ['运镜', '动感'],
    duration: 45,
  },
]

export function getVideo(id: string): VideoItem | undefined {
  return VIDEOS.find((v) => v.id === id)
}

// 素材接入：封面 + 视频文件
export function videoCover(id: string): string | undefined {
  return asset(`${id}_cover`)
}
export function videoSrc(id: string): string | undefined {
  return asset(id)
}
