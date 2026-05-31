// 进阶拍摄引导数据（PRD 2.2 P1：希区柯克变焦 / 伪一镜到底，先做教程+拍摄引导）

export interface GuideStep {
  title: string
  desc: string
  /** 该步对应的镜头示范素材基础名（放进 src/assets/media 自动生效） */
  mediaBase?: string
}

export interface ShootingGuide {
  id: string
  name_cn: string
  name_en: string
  emoji: string
  intro: string // 一句话简介
  what: string // 原理说明
  tips: string[] // 拍摄技巧
  scenes: string[] // 适用场景
  params: { k: string; v: string }[] // 推荐参数
  steps: GuideStep[] // 分步引导
  /** 是否为会员功能 */
  is_premium: boolean
}

export const GUIDES: Record<string, ShootingGuide> = {
  hitchcock: {
    id: 'hitchcock',
    name_cn: '希区柯克变焦',
    name_en: 'Dolly Zoom',
    emoji: '🌀',
    intro: '经典希区柯克升降变焦，一键教学、智能引导，轻松拍出电影感',
    what: '通过物理移动相机并反向变焦，让主体大小不变、背景产生剧烈透视变化，营造凝固压迫的视觉效果（主体不变，背景拉伸）。',
    tips: [
      '保持移动匀速，避免抖动',
      '主体始终在画面中央',
      '建议使用广角镜头起幅',
      '光线充足，效果更佳',
    ],
    scenes: ['悬疑惊悚', '剧情转折', '心理压迫', '科幻氛围'],
    params: [
      { k: '分辨率', v: '1080P / 4K' },
      { k: '帧率', v: '24 / 30fps' },
      { k: '镜头', v: '24–70mm' },
      { k: '移动速度', v: '慢速匀速' },
      { k: '稳定器', v: '推荐使用' },
    ],
    is_premium: true,
    steps: [
      {
        title: '锁定主体',
        desc: '将人物放在画面中央，点击锁定按钮，保持主体清晰。',
        mediaBase: 'guide_hitchcock_s1',
      },
      {
        title: '后退 + 放大',
        desc: '相机缓慢后退的同时镜头放大（zoom in），保持主体大小不变。',
        mediaBase: 'guide_hitchcock_s2',
      },
      {
        title: '匀速移动',
        desc: '全程保持匀速，背景会随透视产生拉伸压缩的眩晕感。',
        mediaBase: 'guide_hitchcock_s3',
      },
      {
        title: '落幅检查',
        desc: '停稳收尾，回看主体大小是否一致、背景透视是否变化明显。',
        mediaBase: 'guide_hitchcock_s4',
      },
    ],
  },

  fake_oner: {
    id: 'fake_oner',
    name_cn: '伪一镜到底',
    name_en: 'Fake Oner',
    emoji: '🎯',
    intro: '用遮挡切口和甩镜拼接，营造一镜穿越的连贯感，无需真正一镜到底',
    what: '把多个镜头在「遮挡满帧」或「运动模糊」处剪开再无缝拼接，观众感觉像一个连续长镜头。关键是前后镜头的运动方向与速度要匹配。',
    tips: [
      '在前景物体完全挡满画面时切点',
      '甩镜拼接要同方向、同速度',
      '前后镜头光线要接近',
      '用稳定器保证运动顺滑',
    ],
    scenes: ['旅行穿越', '场景转换', '创意转场', '城市漫游'],
    params: [
      { k: '分辨率', v: '1080P / 4K' },
      { k: '帧率', v: '60fps（便于变速）' },
      { k: '镜头', v: '广角 / 主摄' },
      { k: '稳定器', v: '强烈推荐' },
    ],
    is_premium: true,
    steps: [
      {
        title: '设计拼接点',
        desc: '规划每段在哪里被遮挡或甩出，标记好「切口」位置。',
        mediaBase: 'guide_oner_s1',
      },
      {
        title: '拍第一段·起幅遮挡',
        desc: '镜头跟随运动，结尾让前景（柱子/人/墙）扫过挡满画面。',
        mediaBase: 'guide_oner_s2',
      },
      {
        title: '拍下一段·同向接入',
        desc: '从遮挡满帧开始，保持相同运动方向继续拍新场景。',
        mediaBase: 'guide_oner_s3',
      },
      {
        title: '拼接对齐',
        desc: '在两段都被遮挡/最模糊的一帧对齐剪开，速度匹配即无缝。',
        mediaBase: 'guide_oner_s4',
      },
    ],
  },
}

export function getGuide(id: string): ShootingGuide | undefined {
  return GUIDES[id]
}
