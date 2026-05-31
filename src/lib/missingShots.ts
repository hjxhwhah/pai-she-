import type { UserProject, ProjectType } from '@/types'

// 每类项目的"必备镜头关键词"（PRD 9.4 规则提醒）
const RULES: Partial<Record<ProjectType, { label: string; keywords: string[] }[]>> =
  {
    product: [
      { label: '产品英雄镜头', keywords: ['英雄', '产品', '主图'] },
      { label: '产品细节特写', keywords: ['细节', '特写', '微距', '质地', '材质'] },
      { label: '使用场景', keywords: ['使用', '场景', '演示', '试'] },
      { label: '品牌定格', keywords: ['品牌', '定格', 'logo', 'slogan'] },
    ],
    store: [
      { label: '店外环境', keywords: ['店外', '门口', '招牌', '橱窗', '环境建立'] },
      { label: '店内环境', keywords: ['店内', '环境', '进门', '进店'] },
      { label: '产品/菜品特写', keywords: ['特写', '菜品', '咖啡', '产品', '拉花', '招牌菜'] },
      { label: '人物反应', keywords: ['试喝', '试吃', '反应', '表情', '人物'] },
      { label: '价格/总结', keywords: ['价格', '推荐', '字幕', '总结', '人均'] },
    ],
    short_drama: [
      { label: '主镜头', keywords: ['建立', '主镜头', '对峙', '双人', '走位', '纵深'] },
      { label: '双方特写', keywords: ['特写', 'a特写', 'b特写', '眼神'] },
      { label: '反应镜头', keywords: ['反应', '过肩', 'ots', '背影', '回忆'] },
      { label: '插入镜头', keywords: ['插入', '细节', '手部', '道具'] },
    ],
  }

/** 返回该项目可能缺失的镜头类型标签 */
export function checkMissingShots(project: UserProject): string[] {
  const rules = RULES[project.project_type]
  if (!rules) return []

  const haystack = project.shots
    .map((s) =>
      `${s.shot_title} ${s.shot_description} ${s.subtitle_note ?? ''}`.toLowerCase()
    )
    .join(' ')

  return rules
    .filter((r) => !r.keywords.some((k) => haystack.includes(k.toLowerCase())))
    .map((r) => r.label)
}
