import type { ShotCard, ProjectType } from '@/types'
import { uid } from './utils'

interface GenerateInput {
  idea: string
  type: ProjectType
}

interface ShotBlueprint {
  title: string
  desc: string
  size: ShotCard['shot_size']
  movement: ShotCard['movement']
  lens?: ShotCard['lens_choice']
  lighting?: ShotCard['lighting']
  sound?: ShotCard['sound']
  subtitle?: string
  duration: number
}

// 各类型的基础分镜结构（规则版，PRD 10.4 示例对齐）
const BLUEPRINTS: Record<ProjectType, ShotBlueprint[]> = {
  store: [
    { title: '店外环境建立', desc: '大远景交代门店位置与氛围', size: 'WS', movement: 'static', sound: 'ambience', duration: 3 },
    { title: '推门进入·遮挡转场', desc: '跟随进门，用门框遮挡做转场', size: 'MS', movement: 'tracking', duration: 3 },
    { title: '店内环境横移', desc: '横移展示店内空间', size: 'FS', movement: 'pan', duration: 4 },
    { title: '招牌细节特写', desc: '产品/出品的大特写，体现质感', size: 'CU', movement: 'static', lens: 'macro', sound: 'foley', duration: 3 },
    { title: '人物试用反应', desc: '人物试喝/试吃的真实反应', size: 'MCU', movement: 'static', duration: 4 },
    { title: '价格与推荐字幕', desc: '中景配人均、推荐花字', size: 'MS', movement: 'static', subtitle: '人均 + 推荐', duration: 4 },
    { title: '店外结尾', desc: '远景收尾，呼应开场', size: 'WS', movement: 'static', duration: 3 },
  ],
  product: [
    { title: '产品英雄镜头', desc: '主体居中，慢推入建立', size: 'MCU', movement: 'push_in', lighting: 'low_key', duration: 5 },
    { title: '细节微距特写', desc: '展现材质与工艺', size: 'ECU', movement: 'static', lens: 'macro', duration: 4 },
    { title: '功能演示', desc: '展示核心卖点的使用过程', size: 'MS', movement: 'tracking', sound: 'foley', duration: 5 },
    { title: '参数花字', desc: '中景配规格参数花字', size: 'MS', movement: 'static', subtitle: '核心参数', duration: 4 },
    { title: '使用场景', desc: '真实场景中的产品', size: 'MCU', movement: 'static', duration: 4 },
    { title: '品牌定格', desc: 'Logo + Slogan 收尾', size: 'MS', movement: 'static', subtitle: 'Logo + Slogan', duration: 3 },
  ],
  talking_head: [
    { title: '中景开场·抛问题', desc: '对镜头抛出观众痛点', size: 'MS', movement: 'static', sound: 'dialogue', duration: 8 },
    { title: '中特写·核心观点', desc: '推近强调你的结论', size: 'MCU', movement: 'static', sound: 'dialogue', duration: 10 },
    { title: '插入素材', desc: '插入示意画面，声音先入', size: 'MS', movement: 'static', sound: 'l_cut', duration: 6 },
    { title: '特写强调重点', desc: '慢推强调关键词', size: 'CU', movement: 'push_in', duration: 6 },
    { title: '中景结尾 CTA', desc: '引导关注点赞收藏', size: 'MS', movement: 'static', subtitle: '关注 + 点赞', duration: 10 },
  ],
  short_drama: [
    { title: '建立镜头', desc: '交代人物关系与空间', size: 'FS', movement: 'static', duration: 6 },
    { title: '过肩 A', desc: '过肩拍向对方', size: 'MCU', movement: 'static', sound: 'dialogue', duration: 6 },
    { title: '过肩 B', desc: '反打过肩', size: 'MCU', movement: 'static', sound: 'dialogue', duration: 6 },
    { title: '情绪特写', desc: '放大冲突情绪', size: 'CU', movement: 'push_in', duration: 5 },
    { title: '插入细节', desc: '手部/道具插入镜头', size: 'CU', movement: 'static', duration: 4 },
    { title: '拉远收尾', desc: '拉出释放情绪', size: 'WS', movement: 'pull_out', duration: 6 },
  ],
  travel: [
    { title: '出发建立镜头', desc: '大远景交代目的地', size: 'WS', movement: 'static', sound: 'ambience', duration: 4 },
    { title: '路上跟拍', desc: '跟随移动增强沉浸', size: 'MS', movement: 'tracking', duration: 5 },
    { title: '地标空镜', desc: '标志性场景', size: 'WS', movement: 'pan', duration: 4 },
    { title: '细节特写', desc: '当地细节/美食特写', size: 'CU', movement: 'static', lens: 'macro', duration: 4 },
    { title: '人物互动', desc: '人物在场景中的反应', size: 'MCU', movement: 'static', duration: 5 },
    { title: '黄昏延时', desc: '氛围延时空镜', size: 'WS', movement: 'static', duration: 4 },
    { title: '结尾感想字幕', desc: '中景配今日总结', size: 'MS', movement: 'static', subtitle: '今日总结', duration: 5 },
  ],
  portrait: [
    { title: '环境人像建立', desc: '人物置于环境中', size: 'FS', movement: 'static', duration: 5 },
    { title: '半身中景', desc: '2x焦段压缩背景', size: 'MS', movement: 'static', lens: '2x', duration: 5 },
    { title: '面部特写', desc: '强调眼神与表情', size: 'CU', movement: 'static', lighting: 'shortside', duration: 5 },
    { title: '细节空镜', desc: '手部/发丝等细节', size: 'ECU', movement: 'static', lens: 'macro', duration: 4 },
    { title: '走动跟拍', desc: '人物走动的动态镜头', size: 'MS', movement: 'tracking', duration: 5 },
  ],
  car: [
    { title: '车辆外观建立', desc: '低角度建立车辆气势', size: 'WS', movement: 'static', duration: 4 },
    { title: '线条特写', desc: '车身线条/轮毂细节', size: 'CU', movement: 'pan', lens: 'macro', duration: 4 },
    { title: '内饰细节', desc: '方向盘/中控特写', size: 'CU', movement: 'static', duration: 4 },
    { title: '行驶跟拍', desc: '跟拍行驶动态', size: 'MS', movement: 'tracking', sound: 'foley', duration: 5 },
    { title: '人物上车', desc: '人车互动', size: 'MCU', movement: 'static', duration: 4 },
    { title: '品牌定格', desc: 'Logo收尾', size: 'MS', movement: 'static', subtitle: 'Logo', duration: 3 },
  ],
  vlog: [
    { title: '开场建立', desc: '交代今天的主题', size: 'MS', movement: 'static', sound: 'dialogue', duration: 5 },
    { title: '过程跟拍', desc: '记录主要过程', size: 'MS', movement: 'tracking', duration: 5 },
    { title: '细节特写', desc: '关键细节特写', size: 'CU', movement: 'static', duration: 4 },
    { title: '人物口播', desc: '面对镜头分享感受', size: 'MCU', movement: 'static', sound: 'dialogue', duration: 6 },
    { title: '氛围空镜', desc: '环境氛围镜头', size: 'WS', movement: 'pan', sound: 'ambience', duration: 4 },
    { title: '结尾总结', desc: '中景收尾配字幕', size: 'MS', movement: 'static', subtitle: '今日总结', duration: 5 },
  ],
}

// 简单关键词 → 类型推断（首页直接输入想法时用）
const TYPE_KEYWORDS: { type: ProjectType; words: string[] }[] = [
  { type: 'store', words: ['探店', '咖啡', '餐厅', '酒吧', '美食', '店'] },
  { type: 'product', words: ['产品', '口红', '数码', '护肤', '球鞋', '广告', '带货'] },
  { type: 'short_drama', words: ['短剧', '吵架', '剧情', '对话', '冲突', '反转'] },
  { type: 'travel', words: ['旅行', '旅游', 'vlog', '城市', '一镜到底'] },
  { type: 'portrait', words: ['人像', '写真', '肖像'] },
  { type: 'car', words: ['汽车', '车', '试驾'] },
  { type: 'talking_head', words: ['口播', '讲解', '知识', '观点', '独白'] },
]

export function inferType(idea: string): ProjectType {
  const s = idea.toLowerCase()
  for (const { type, words } of TYPE_KEYWORDS) {
    if (words.some((w) => s.includes(w.toLowerCase()))) return type
  }
  return 'vlog'
}

/** 生成项目名 */
export function suggestProjectName(idea: string, type: ProjectType): string {
  const clean = idea.trim().slice(0, 16)
  if (clean) return clean
  return `${type} 项目`
}

/** 规则版 AI 文本转分镜：根据类型蓝本生成镜头卡片 */
export function generateStoryboard({ idea, type }: GenerateInput): ShotCard[] {
  const blueprint = BLUEPRINTS[type] ?? BLUEPRINTS.vlog
  // 把 idea 里的关键名词嵌进第一镜描述，增加"定制感"
  const topic = idea.trim().slice(0, 20)

  return blueprint.map((b, i) => ({
    id: uid('aishot'),
    shot_number: i + 1,
    shot_title: b.title,
    shot_description:
      i === 0 && topic ? `${b.desc}（主题：${topic}）` : b.desc,
    duration: b.duration,
    shot_size: b.size,
    movement: b.movement,
    lens_choice: b.lens,
    lighting: b.lighting,
    sound: b.sound,
    subtitle_note: b.subtitle,
    status: 'todo',
  }))
}
