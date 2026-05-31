import { useEffect, useRef, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { MediaPlaceholder } from '@/components/MediaPlaceholder'
import { Badge, BrandButton, CardHead, GlassCard } from '@/components/ui'
import {
  mockRecognize,
  smartBreak,
  toSRT,
  type SubtitleLine,
} from '@/lib/subtitle'
import {
  isSpeechSupported,
  startRecognition,
  type SpeechController,
} from '@/lib/speech'
import { downloadText } from '@/lib/export'
import { uid } from '@/lib/utils'

type SubPos = 'bottom' | 'center'

export function SubtitlePage() {
  const [lines, setLines] = useState<SubtitleLine[]>([])
  const [recognizing, setRecognizing] = useState(false)
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [active, setActive] = useState(0)
  const ctrlRef = useRef<SpeechController | null>(null)
  const speechOk = isSpeechSupported()

  // 样式设置（PRD 11.2）
  const [fontSize, setFontSize] = useState(16)
  const [pos, setPos] = useState<SubPos>('bottom')
  const [style, setStyle] = useState<'stroke' | 'bar'>('stroke')

  // 卸载时停止识别
  useEffect(() => () => ctrlRef.current?.stop(), [])

  // 示例识别（演示）
  const recognize = () => {
    setRecognizing(true)
    setTimeout(() => {
      setLines(mockRecognize())
      setRecognizing(false)
    }, 800)
  }

  // 真实语音识别（麦克风）
  const toggleListen = () => {
    if (listening) {
      ctrlRef.current?.stop()
      ctrlRef.current = null
      setListening(false)
      setInterim('')
      return
    }
    const ctrl = startRecognition({
      lang: 'zh-CN',
      onSegment: (seg) => {
        setLines((ls) => [
          ...ls,
          { id: uid('sub'), start: seg.start, end: seg.end, text: seg.text },
        ])
        setInterim('')
      },
      onInterim: (t) => setInterim(t),
      onError: (msg) => {
        alert(msg)
        setListening(false)
        setInterim('')
      },
      onEnd: () => {
        setListening(false)
        setInterim('')
      },
    })
    if (!ctrl) {
      alert('当前浏览器不支持语音识别，建议用 Chrome / Edge')
      return
    }
    ctrlRef.current = ctrl
    setListening(true)
  }

  const updateText = (lineId: string, text: string) =>
    setLines((ls) => ls.map((l) => (l.id === lineId ? { ...l, text } : l)))

  const preview = lines[active]
  const previewLines = preview ? smartBreak(preview.text) : []

  const subtitleStyle: React.CSSProperties =
    style === 'stroke'
      ? {
          color: '#fff',
          textShadow:
            '0 0 2px #000, 1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000',
        }
      : {
          color: '#fff',
          background: 'rgba(0,0,0,0.5)',
          padding: '2px 8px',
          borderRadius: 6,
        }

  return (
    <div className="pb-28">
      <TopBar
        title="智能字幕"
        right={
          lines.length > 0 ? (
            <button
              onClick={() =>
                downloadText('字幕.srt', toSRT(lines))
              }
              className="text-xs text-[var(--color-brand)]"
            >
              导出SRT
            </button>
          ) : undefined
        }
      />

      <div className="px-4 pt-3 space-y-3 fade-up">
        {/* 视频预览 + 字幕叠加 */}
        <div className="relative">
          <MediaPlaceholder
            kind="video"
            ratio="9/16"
            label="视频预览"
            className="max-h-[40vh] mx-auto"
          />
          {previewLines.length > 0 && (
            <div
              className="absolute left-0 right-0 flex flex-col items-center gap-0.5 px-4 text-center pointer-events-none"
              style={{
                bottom: pos === 'bottom' ? '12%' : 'auto',
                top: pos === 'center' ? '45%' : 'auto',
                fontSize,
              }}
            >
              {previewLines.map((l, i) => (
                <span key={i} style={subtitleStyle} className="font-semibold leading-snug">
                  {l}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 实时识别控制（真实麦克风识别） */}
        <GlassCard className="p-4" glow={listening}>
          <div className="flex items-center gap-2 mb-2">
            <CardHead icon="🎙️" title="语音识别字幕" />
            <Badge tone={speechOk ? 'success' : 'warn'} className="ml-auto">
              {speechOk ? '真实可用' : '浏览器不支持'}
            </Badge>
          </div>
          <p className="text-xs text-[var(--color-text-dim)] mb-3 leading-relaxed">
            点击下方按钮，对着麦克风说话即可实时转成字幕（边播视频边念旁白也可以）。
            建议使用 Chrome / Edge 浏览器。
          </p>

          <BrandButton
            className="w-full"
            onClick={toggleListen}
            disabled={!speechOk}
          >
            {listening ? '⏹ 停止识别' : '🎙️ 开始实时识别'}
          </BrandButton>

          {listening && (
            <div className="mt-3 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-accent)]" />
              </span>
              <span className="text-xs text-[var(--color-text-soft)]">
                正在聆听… {interim && `「${interim}」`}
              </span>
            </div>
          )}

          {lines.length === 0 && !listening && (
            <button
              onClick={recognize}
              disabled={recognizing}
              className="w-full glass rounded-xl py-2.5 text-xs mt-2.5 text-[var(--color-text-soft)]"
            >
              {recognizing ? '加载中…' : '没有麦克风？载入一段示例字幕体验'}
            </button>
          )}
        </GlassCard>

        {lines.length === 0 ? (
          <p className="text-center text-xs text-[var(--color-text-dim)] py-6">
            识别出的字幕会显示在这里，可逐条编辑、调样式、导出 SRT
          </p>
        ) : (
          <>
            {/* 样式设置 */}
            <GlassCard className="p-3.5">
              <CardHead icon="🎨" title="字幕样式" />
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                    字号 {fontSize}px
                  </p>
                  <input
                    type="range"
                    min={12}
                    max={28}
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-full accent-[var(--color-brand)]"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                      位置
                    </p>
                    <div className="flex gap-2">
                      {(['bottom', 'center'] as SubPos[]).map((p) => (
                        <button
                          key={p}
                          onClick={() => setPos(p)}
                          className={`flex-1 py-1.5 rounded-lg text-xs border ${
                            pos === p
                              ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                              : 'text-[var(--color-text-soft)] border-[var(--color-line)]'
                          }`}
                        >
                          {p === 'bottom' ? '底部' : '居中'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-[var(--color-text-soft)] mb-1.5">
                      样式
                    </p>
                    <div className="flex gap-2">
                      {(['stroke', 'bar'] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => setStyle(st)}
                          className={`flex-1 py-1.5 rounded-lg text-xs border ${
                            style === st
                              ? 'text-[var(--color-brand)] border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.12)]'
                              : 'text-[var(--color-text-soft)] border-[var(--color-line)]'
                          }`}
                        >
                          {st === 'stroke' ? '白字黑边' : '半透底条'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* 字幕列表 */}
            <div>
              <h2 className="text-base font-bold flex items-center gap-2 mb-2">
                <span className="w-1 h-4 rounded-full bg-[var(--color-brand)]" />
                字幕列表（{lines.length} 条）
              </h2>
              <div className="space-y-2">
                {lines.map((l, i) => {
                  const broken = smartBreak(l.text)
                  const tooLong = l.text.length > 36
                  return (
                    <GlassCard
                      key={l.id}
                      className={`p-2.5 ${active === i ? 'glow-edge' : ''}`}
                      onClick={() => setActive(i)}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] text-[var(--color-text-dim)]">
                          {fmt(l.start)} → {fmt(l.end)}
                        </span>
                        {broken.length > 1 && (
                          <Badge tone="brand">已断 {broken.length} 行</Badge>
                        )}
                        {tooLong && <Badge tone="warn">偏长</Badge>}
                      </div>
                      <textarea
                        value={l.text}
                        onChange={(e) => updateText(l.id, e.target.value)}
                        rows={2}
                        className="w-full bg-transparent outline-none text-sm resize-none"
                      />
                    </GlassCard>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </div>

      {lines.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40 glass border-t border-[var(--color-line)] px-4 py-3 pb-safe flex gap-2.5">
          <button
            onClick={() => downloadText('字幕.srt', toSRT(lines))}
            className="glass rounded-xl px-4 py-3 text-sm flex-1"
          >
            导出 SRT
          </button>
          <BrandButton
            className="flex-1"
            onClick={() => alert('导出带字幕视频需在剪辑端合成（规划中）')}
          >
            导出带字幕视频
          </BrandButton>
        </div>
      )}
    </div>
  )
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
