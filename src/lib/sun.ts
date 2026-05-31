// 太阳时刻计算（日出/日落/黄金时刻/蓝调时刻）
// 基于 NOAA 简化日出方程，输入经纬度与日期，返回当地各关键时刻。

interface SunTimes {
  sunrise: Date | null
  sunset: Date | null
  goldenMorningEnd: Date | null // 日出后黄金时刻结束（太阳高度 ~6°）
  goldenEveningStart: Date | null // 日落前黄金时刻开始
  blueMorning: Date | null // 民用晨光（太阳 -6°）
  blueEvening: Date | null // 民用昏影（太阳 -6°）
  polar?: 'day' | 'night'
}

const rad = Math.PI / 180

// 给定太阳高度角 angle（度），返回当天该高度对应的早/晚时刻
function timeAtAngle(
  date: Date,
  lat: number,
  lng: number,
  angle: number,
  morning: boolean
): Date | null {
  // 当年第几天
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const dayOfYear = Math.floor(diff / 86400000)

  // 太阳赤纬
  const decl =
    23.45 * rad * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81))

  const latR = lat * rad
  const cosH =
    (Math.sin(angle * rad) - Math.sin(latR) * Math.sin(decl)) /
    (Math.cos(latR) * Math.cos(decl))

  if (cosH > 1) return null // 太阳全天低于该角度（极夜方向）
  if (cosH < -1) return null // 太阳全天高于该角度（极昼方向）

  const H = Math.acos(cosH) / rad // 时角（度）
  // 均时差近似
  const B = ((2 * Math.PI) / 364) * (dayOfYear - 81)
  const eqTime =
    9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B) // 分钟

  // 太阳正午（本地时，分钟）
  const tzOffsetMin = -date.getTimezoneOffset() // 东区为正
  const solarNoon = 720 - 4 * lng - eqTime + tzOffsetMin // 分钟（当地）
  const minutes = morning ? solarNoon - 4 * H : solarNoon + 4 * H

  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setMinutes(minutes)
  return d
}

export function getSunTimes(date: Date, lat: number, lng: number): SunTimes {
  const sunrise = timeAtAngle(date, lat, lng, -0.833, true)
  const sunset = timeAtAngle(date, lat, lng, -0.833, false)
  const goldenMorningEnd = timeAtAngle(date, lat, lng, 6, true)
  const goldenEveningStart = timeAtAngle(date, lat, lng, 6, false)
  const blueMorning = timeAtAngle(date, lat, lng, -6, true)
  const blueEvening = timeAtAngle(date, lat, lng, -6, false)

  let polar: 'day' | 'night' | undefined
  if (!sunrise && !sunset) {
    // 粗判极昼/极夜：用正午太阳高度
    const start = new Date(date.getFullYear(), 0, 0)
    const dayOfYear = Math.floor(
      (date.getTime() - start.getTime()) / 86400000
    )
    const decl = 23.45 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81))
    const noonAlt = 90 - Math.abs(lat - decl)
    polar = noonAlt > 0 ? 'day' : 'night'
  }

  return {
    sunrise,
    sunset,
    goldenMorningEnd,
    goldenEveningStart,
    blueMorning,
    blueEvening,
    polar,
  }
}

// 常用城市经纬度
export const CITIES: { name: string; lat: number; lng: number }[] = [
  { name: '北京', lat: 39.9, lng: 116.4 },
  { name: '上海', lat: 31.23, lng: 121.47 },
  { name: '广州', lat: 23.13, lng: 113.26 },
  { name: '深圳', lat: 22.54, lng: 114.06 },
  { name: '成都', lat: 30.57, lng: 104.07 },
  { name: '杭州', lat: 30.27, lng: 120.16 },
  { name: '西安', lat: 34.34, lng: 108.94 },
  { name: '哈尔滨', lat: 45.8, lng: 126.53 },
  { name: '昆明', lat: 25.04, lng: 102.71 },
  { name: '三亚', lat: 18.25, lng: 109.51 },
]

export function fmtTime(d: Date | null): string {
  if (!d || isNaN(d.getTime())) return '--:--'
  return `${String(d.getHours()).padStart(2, '0')}:${String(
    d.getMinutes()
  ).padStart(2, '0')}`
}
