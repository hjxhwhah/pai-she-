// 真实语音识别封装（Web Speech API）
// 浏览器原生能力，无需服务器。Chrome / Edge 支持最好。

/* eslint-disable @typescript-eslint/no-explicit-any */

export interface SpeechSegment {
  text: string
  start: number // 相对开始的秒
  end: number
}

type RecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: ((e: any) => void) | null
  onerror: ((e: any) => void) | null
  onend: (() => void) | null
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
  )
}

export interface SpeechController {
  stop: () => void
}

/**
 * 开始实时语音识别。
 * @param onSegment 每识别出一句（最终结果）时回调，带相对时间轴
 * @param onInterim 中间实时结果（用于显示"正在识别…"）
 * @param onEnd 识别结束/出错回调
 */
export function startRecognition(opts: {
  lang?: string
  onSegment: (seg: SpeechSegment) => void
  onInterim?: (text: string) => void
  onError?: (msg: string) => void
  onEnd?: () => void
}): SpeechController | null {
  const Ctor =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  if (!Ctor) return null

  const rec: RecognitionLike = new Ctor()
  rec.lang = opts.lang ?? 'zh-CN'
  rec.continuous = true
  rec.interimResults = true

  const startTime = Date.now()
  let stopped = false

  rec.onresult = (e: any) => {
    let interim = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i]
      const txt = res[0].transcript.trim()
      if (res.isFinal) {
        const now = (Date.now() - startTime) / 1000
        const dur = Math.max(1.5, txt.length * 0.28)
        opts.onSegment({
          text: txt,
          start: Math.max(0, now - dur),
          end: now,
        })
      } else {
        interim += txt
      }
    }
    if (interim && opts.onInterim) opts.onInterim(interim)
  }

  rec.onerror = (e: any) => {
    const map: Record<string, string> = {
      'not-allowed': '麦克风权限被拒绝，请在浏览器允许麦克风',
      'no-speech': '没有检测到语音，请靠近麦克风再试',
      'audio-capture': '找不到麦克风设备',
      network: '识别服务网络异常，请检查网络',
    }
    opts.onError?.(map[e.error] ?? `识别出错：${e.error}`)
  }

  rec.onend = () => {
    if (!stopped) {
      // continuous 模式有时会自动结束，自动重启保持连续
      try {
        rec.start()
        return
      } catch {
        /* ignore */
      }
    }
    opts.onEnd?.()
  }

  try {
    rec.start()
  } catch {
    return null
  }

  return {
    stop: () => {
      stopped = true
      rec.stop()
    },
  }
}
