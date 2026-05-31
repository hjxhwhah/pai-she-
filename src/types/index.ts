// ===== 枚举与基础选项（对应 PRD 第15章数据结构） =====

export type ProjectType =
  | 'talking_head' // 口播
  | 'product' // 产品
  | 'store' // 探店
  | 'portrait' // 人像
  | 'short_drama' // 短剧
  | 'travel' // 旅行
  | 'car' // 汽车
  | 'vlog' // Vlog

export type TargetPlatform =
  | 'douyin'
  | 'xiaohongshu'
  | 'bilibili'
  | 'youtube'
  | 'instagram'
  | 'tiktok'

export type AspectRatio = '9:16' | '16:9' | '1:1' | '4:3' | '2.39:1'

export type ProjectStatus = 'draft' | 'shooting' | 'completed'

export type ShotStatus = 'todo' | 'done' | 'retake'

export type ShotSize = 'WS' | 'FS' | 'MS' | 'MCU' | 'CU' | 'ECU'

export type Framing = 'single' | 'two_shot' | 'ots' | 'dirty_single' | 'crowd'

export type CameraAngle =
  | 'eye_level'
  | 'low_angle'
  | 'high_angle'
  | 'dutch'
  | 'overhead'

export type LensChoice = '0.5x' | '1x' | '2x' | '3x' | '5x' | 'macro'

export type Movement =
  | 'static'
  | 'pan'
  | 'tilt'
  | 'push_in'
  | 'pull_out'
  | 'tracking'
  | 'arc'
  | 'whip_pan'
  | 'dolly_zoom'

export type Lighting =
  | 'natural'
  | 'soft_light'
  | 'low_key'
  | 'high_key'
  | 'rembrandt'
  | 'butterfly'
  | 'shortside'

export type SoundDesign =
  | 'dialogue'
  | 'j_cut'
  | 'l_cut'
  | 'foley'
  | 'ambience'
  | 'music'

export type Difficulty = 'simple' | 'medium' | 'advanced'

export type TechniqueCategory =
  | 'shot_size' // 景别
  | 'framing' // 框景
  | 'angle' // 角度
  | 'composition' // 构图
  | 'movement' // 运镜
  | 'lens' // 焦段
  | 'lighting' // 灯光
  | 'transition' // 转场
  | 'subtitle' // 字幕
  | 'sound' // 声音

// ===== 镜头卡片 =====

export interface ShotCard {
  id: string
  project_id?: string
  shot_number: number
  shot_title: string
  shot_description: string
  example_image_url?: string
  example_video_url?: string
  user_reference_image_url?: string
  user_uploaded_clip_url?: string
  shot_size?: ShotSize
  framing?: Framing
  camera_angle?: CameraAngle
  lens_choice?: LensChoice
  movement?: Movement
  lighting?: Lighting
  sound?: SoundDesign
  subtitle_note?: string
  duration: number
  location?: string
  props?: string[]
  talent?: string
  gear?: string[]
  shooting_note?: string
  risk_note?: string
  status: ShotStatus
}

// ===== 用户项目 =====

export interface UserProject {
  id: string
  user_id: string
  project_name: string
  project_type: ProjectType
  target_platform?: TargetPlatform
  aspect_ratio: AspectRatio
  total_duration: number
  shot_count: number
  completed_shot_count: number
  status: ProjectStatus
  style_tags?: string[]
  shots: ShotCard[]
  created_at: string
  updated_at: string
}

// ===== 模板 =====

export interface Template {
  id: string
  name: string
  project_type: ProjectType
  tags: string[]
  cover_image_url?: string
  preview_video_url?: string
  full_video_url?: string
  shot_count: number
  film_duration: number // 预计成片时长（秒）
  shooting_duration: number // 预计拍摄时长（分钟）
  difficulty: Difficulty
  is_premium: boolean
  scene_desc: string // 适合场景
  result_desc: string // 最终效果说明
  gear: string[] // 所需道具/设备
  shots: ShotCard[]
}

// ===== 技法（镜头词典） =====

export interface Technique {
  id: string
  name_cn: string
  name_en: string
  category: TechniqueCategory
  cover_image_url?: string
  demo_video_url?: string
  bad_example_image_url?: string
  good_example_image_url?: string
  suitable_types: ProjectType[]
  emotion_tags: string[]
  shooting_steps: string[]
  common_mistakes: string[]
  practice_task: string
  related_templates: string[]
  theory_text: string
  is_premium: boolean
  is_published: boolean
}
