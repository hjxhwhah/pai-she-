// 智能字幕（PRD 11）

export interface SubtitleLine {
  id: string
  start: number // 秒
  end: number // 秒
  text: string
}

/** 智能断行：中文单行 15-20 字，不超过两行（PRD 11.3） */
export function smartBreak(text: string, maxPerLine = 18): string[] {
  const clean = text.trim()
  if (clean.length <= maxPerLine) return [clean]

  // 优先在标点处断开
  const punct = /[，。！？、；,.!?;]/
  let cut = -1
  for (let i = Math.min(maxPerLine, clean.length - 1); i >= maxPerLine - 6; i--) {
    if (punct.test(clean[i])) {
      cut = i + 1
      break
    }
  }
  if (cut === -1) cut = maxPerLine

  const first = clean.slice(0, cut)
  const rest = clean.slice(cut)
  // 最多两行，第二行超长则截断提示
  return [first, rest.length > maxPerLine ? rest.slice(0, maxPerLine) + '…' : rest]
}

/** 秒 → SRT 时间戳 00:00:00,000 */
function srtTime(sec: number): string {
  const ms = Math.round((sec % 1) * 1000)
  const s = Math.floor(sec) % 60
  const m = Math.floor(sec / 60) % 60
  const h = Math.floor(sec / 3600)
  const pad = (n: number, l = 2) => String(n).padStart(l, '0')
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`
}

/** 导出 SRT */
export function toSRT(lines: SubtitleLine[]): string {
  return lines
    .map((l, i) => {
      const broken = smartBreak(l.text).join('\n')
      return `${i + 1}\n${srtTime(l.start)} --> ${srtTime(l.end)}\n${broken}\n`
    })
    .join('\n')
}

// 模拟"语音识别"结果（真实场景接 ASR）
const MOCK_SENTENCES = [
  '欢迎来到这家藏在巷子里的咖啡店',
  '一进门就能闻到浓郁的咖啡香气',
  '他们家的招牌是这杯海盐拿铁',
  '奶泡绵密，入口先咸后甜',
  '环境很安静，适合一个人放空',
  '人均大概四十块，性价比很高',
  '喜欢的话记得点赞收藏，下次带你去更多好店',
]

/** 生成示例字幕（每条按内容长度估算时长） */
export function mockRecognize(): SubtitleLine[] {
  let t = 0
  return MOCK_SENTENCES.map((text, i) => {
    const dur = Math.max(2, Math.round(text.length * 0.28))
    const line = {
      id: `sub_${i}`,
      start: t,
      end: t + dur,
      text,
    }
    t += dur
    return line
  })
}
