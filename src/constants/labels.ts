import type {
  ProjectType,
  TargetPlatform,
  AspectRatio,
  ShotSize,
  Framing,
  CameraAngle,
  LensChoice,
  Movement,
  Lighting,
  SoundDesign,
  Difficulty,
  ShotStatus,
  ProjectStatus,
  TechniqueCategory,
} from '@/types'

export const PROJECT_TYPE_LABEL: Record<ProjectType, string> = {
  talking_head: '口播',
  product: '产品',
  store: '探店',
  portrait: '人像',
  short_drama: '短剧',
  travel: '旅行',
  car: '汽车',
  vlog: 'Vlog',
}

// 首页快捷入口顺序（PRD 4.2 B）
export const HOME_QUICK_TYPES: ProjectType[] = [
  'talking_head',
  'product',
  'store',
  'portrait',
  'short_drama',
  'travel',
  'car',
  'vlog',
]

export const PROJECT_TYPE_EMOJI: Record<ProjectType, string> = {
  talking_head: '🎤',
  product: '📦',
  store: '🏪',
  portrait: '👤',
  short_drama: '🎬',
  travel: '✈️',
  car: '🚗',
  vlog: '📹',
}

export const PLATFORM_LABEL: Record<TargetPlatform, string> = {
  douyin: '抖音',
  xiaohongshu: '小红书',
  bilibili: 'B站',
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
}

export const ASPECT_RATIOS: AspectRatio[] = [
  '9:16',
  '16:9',
  '1:1',
  '4:3',
  '2.39:1',
]

export const SHOT_SIZE_LABEL: Record<ShotSize, string> = {
  WS: '远景',
  FS: '全景',
  MS: '中景',
  MCU: '中特写',
  CU: '特写',
  ECU: '大特写',
}

export const FRAMING_LABEL: Record<Framing, string> = {
  single: '单人',
  two_shot: '双人',
  ots: '过肩',
  dirty_single: '带前景单人',
  crowd: '群像',
}

export const ANGLE_LABEL: Record<CameraAngle, string> = {
  eye_level: '平视',
  low_angle: '低角度',
  high_angle: '高角度',
  dutch: '荷兰角',
  overhead: '俯拍',
}

export const LENS_LABEL: Record<LensChoice, string> = {
  '0.5x': '0.5x 超广角',
  '1x': '1x 主摄',
  '2x': '2x 长焦',
  '3x': '3x 长焦',
  '5x': '5x 长焦',
  macro: '微距',
}

export const MOVEMENT_LABEL: Record<Movement, string> = {
  static: '固定',
  pan: '横摇',
  tilt: '竖摇',
  push_in: '推入',
  pull_out: '拉出',
  tracking: '跟拍',
  arc: '环绕',
  whip_pan: '甩镜',
  dolly_zoom: '滑动变焦',
}

export const LIGHTING_LABEL: Record<Lighting, string> = {
  natural: '自然光',
  soft_light: '柔光',
  low_key: '低调光',
  high_key: '高调光',
  rembrandt: '伦勃朗光',
  butterfly: '蝴蝶光',
  shortside: '暗侧光',
}

export const SOUND_LABEL: Record<SoundDesign, string> = {
  dialogue: '对白',
  j_cut: 'J-Cut',
  l_cut: 'L-Cut',
  foley: '拟音',
  ambience: '环境声',
  music: '音乐',
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  simple: '简单',
  medium: '中等',
  advanced: '高级',
}

export const SHOT_STATUS_LABEL: Record<ShotStatus, string> = {
  todo: '未拍',
  done: '已拍',
  retake: '需重拍',
}

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  draft: '未开始',
  shooting: '拍摄中',
  completed: '已完成',
}

export const TECHNIQUE_CATEGORY_LABEL: Record<TechniqueCategory, string> = {
  shot_size: '景别',
  framing: '框景',
  angle: '角度',
  composition: '构图',
  movement: '运镜',
  lens: '焦段',
  lighting: '灯光',
  transition: '转场',
  subtitle: '字幕',
  sound: '声音',
}
