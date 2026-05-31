// 存储 / 录制时长换算
// 根据分辨率、帧率、编码估算码率，再结合可用存储算出能拍多久。
// 码率为主流手机/相机近似值，仅供现场估算参考。

export type Resolution = '720p' | '1080p' | '4k'
export type Codec = 'hevc' | 'h264' | 'prores'

// 各组合的近似码率（Mbps）。-1 表示该组合不适用（如 ProRes 720p）。
const BITRATE: Record<Codec, Record<Resolution, Record<number, number>>> = {
  // 高效（HEVC / H.265）——手机默认，体积小
  hevc: {
    '720p': { 24: 4, 30: 5, 60: 8 },
    '1080p': { 24: 7, 30: 8, 60: 13 },
    '4k': { 24: 16, 30: 22, 60: 44 },
  },
  // 兼容性最好（H.264）——体积约为 HEVC 的 1.7 倍
  h264: {
    '720p': { 24: 8, 30: 9, 60: 14 },
    '1080p': { 24: 12, 30: 14, 60: 24 },
    '4k': { 24: 28, 30: 36, 60: 78 },
  },
  // 专业 ProRes（422 HQ）——体积巨大，后期友好
  prores: {
    '720p': { 24: -1, 30: -1, 60: -1 },
    '1080p': { 24: 75, 30: 94, 60: 190 },
    '4k': { 24: 300, 30: 373, 60: 800 },
  },
}

export const RESOLUTION_LABEL: Record<Resolution, string> = {
  '720p': '720P 高清',
  '1080p': '1080P 全高清',
  '4k': '4K 超高清',
}

export const CODEC_LABEL: Record<Codec, string> = {
  hevc: '高效 HEVC',
  h264: '兼容 H.264',
  prores: '专业 ProRes',
}

export const FPS_OPTIONS = [24, 30, 60]

// 常见可用存储预设（GB）
export const STORAGE_PRESETS = [16, 32, 64, 128, 256, 512]

export interface RecordResult {
  available: boolean // 该编码/分辨率组合是否可用
  bitrate: number // Mbps
  mbPerMin: number // 每分钟占用（MB）
  gbPerHour: number // 每小时占用（GB）
  totalSeconds: number // 给定存储可录制总秒数
  timeLabel: string // 友好时长，如 "2 小时 13 分"
}

/** 把秒数格式化成「x 小时 y 分」或「y 分 z 秒」 */
export function fmtDuration(totalSeconds: number): string {
  if (totalSeconds < 60) return `${Math.floor(totalSeconds)} 秒`
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  if (h > 0) return m > 0 ? `${h} 小时 ${m} 分` : `${h} 小时`
  const s = Math.floor(totalSeconds % 60)
  return s > 0 ? `${m} 分 ${s} 秒` : `${m} 分`
}

/**
 * 计算录制时长。
 * @param resolution 分辨率
 * @param fps 帧率
 * @param codec 编码
 * @param storageGB 可用存储（GB，按 1GB=1000MB 计，贴近厂商标称容量）
 */
export function calcRecording(
  resolution: Resolution,
  fps: number,
  codec: Codec,
  storageGB: number
): RecordResult {
  const bitrate = BITRATE[codec]?.[resolution]?.[fps] ?? -1
  if (bitrate <= 0) {
    return {
      available: false,
      bitrate: 0,
      mbPerMin: 0,
      gbPerHour: 0,
      totalSeconds: 0,
      timeLabel: '—',
    }
  }
  // Mbps → MB/s：/8 得 MB/s
  const mbPerSec = bitrate / 8
  const mbPerMin = mbPerSec * 60
  const gbPerHour = (mbPerMin * 60) / 1000
  const totalMB = storageGB * 1000
  const totalSeconds = totalMB / mbPerSec
  return {
    available: true,
    bitrate,
    mbPerMin: Math.round(mbPerMin),
    gbPerHour: Math.round(gbPerHour * 10) / 10,
    totalSeconds,
    timeLabel: fmtDuration(totalSeconds),
  }
}
