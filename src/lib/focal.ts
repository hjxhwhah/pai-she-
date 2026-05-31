// 等效焦段换算（PRD 12）

export interface FocalResult {
  equivalent: string // 全画幅等效焦段
  suitable: string[] // 适合拍摄
  shotSize: string // 推荐景别
  notes: string[] // 注意事项
}

// 手机常见倍率 → 全画幅等效焦段（主流旗舰近似值）
const PHONE_TABLE: { mult: number; min: number; max: number }[] = [
  { mult: 0.5, min: 13, max: 15 },
  { mult: 1, min: 24, max: 28 },
  { mult: 2, min: 48, max: 52 },
  { mult: 3, min: 70, max: 77 },
  { mult: 5, min: 120, max: 125 },
]

function describe(minMm: number, maxMm: number): FocalResult {
  const mid = (minMm + maxMm) / 2
  if (mid < 18) {
    return {
      equivalent: `约 ${minMm}-${maxMm}mm（超广角）`,
      suitable: ['大范围环境建立', '风光', '狭小空间', '夸张透视'],
      shotSize: '大远景 / 远景',
      notes: ['边缘畸变明显，慎拍人脸', '靠太近主体会被拉伸变形'],
    }
  }
  if (mid < 35) {
    return {
      equivalent: `约 ${minMm}-${maxMm}mm（广角/标准）`,
      suitable: ['Vlog', '环境人像', '探店环境', '日常记录'],
      shotSize: '全景 / 中景',
      notes: ['离人脸过近仍有轻微变形', '最通用，画质通常最好'],
    }
  }
  if (mid < 70) {
    return {
      equivalent: `约 ${minMm}-${maxMm}mm（标准/小长焦）`,
      suitable: ['人像', '中景口播', '产品特写', '采访'],
      shotSize: '中景 / 中特写',
      notes: ['拍人脸比 0.5x/1x 更自然', '后退取景，空间被适度压缩'],
    }
  }
  if (mid < 105) {
    return {
      equivalent: `约 ${minMm}-${maxMm}mm（长焦）`,
      suitable: ['特写人像', '产品压缩感', '局部细节'],
      shotSize: '中特写 / 特写',
      notes: ['背景压缩、虚化更强', '光线不足时画质会下降，注意防抖'],
    }
  }
  return {
    equivalent: `约 ${minMm}-${maxMm}mm（远摄）`,
    suitable: ['远距离特写', '强压缩背景', '舞台/演出'],
    shotSize: '特写 / 大特写',
    notes: ['务必用三脚架或开启防抖', '数码变焦部分会损失画质'],
  }
}

/** 手机倍率换算 */
export function calcPhone(mult: number): FocalResult {
  // 找到最接近的档位
  const exact = PHONE_TABLE.find((p) => p.mult === mult)
  if (exact) return describe(exact.min, exact.max)
  // 线性估算：以 1x≈26mm 为基准
  const base = 26
  const mm = Math.round(base * mult)
  return describe(Math.round(mm * 0.95), Math.round(mm * 1.05))
}

/** 相机实际焦距 + 等效系数换算 */
export function calcCamera(focalMm: number, cropFactor: number): FocalResult {
  const eq = Math.round(focalMm * cropFactor)
  return describe(eq, eq)
}

// 传感器等效系数
export const SENSOR_CROP: { label: string; factor: number }[] = [
  { label: '全画幅', factor: 1 },
  { label: 'APS-C (1.5x)', factor: 1.5 },
  { label: 'APS-C 佳能 (1.6x)', factor: 1.6 },
  { label: 'M4/3 (2x)', factor: 2 },
  { label: '1英寸 (2.7x)', factor: 2.7 },
]

export const PHONE_MULTS = [0.5, 1, 2, 3, 5]
