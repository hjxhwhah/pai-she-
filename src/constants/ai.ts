// AI 点数消耗（PRD 16.3）
export const AI_COST = {
  generateStoryboard: 2, // AI生成分镜
  optimizeStoryboard: 1, // AI优化分镜
  shootingAdvice: 1, // AI生成拍摄建议
  subtitleTranslate: 1, // AI字幕翻译
} as const

export type AiAction = keyof typeof AI_COST
