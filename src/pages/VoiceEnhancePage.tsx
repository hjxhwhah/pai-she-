import { useRef, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { Badge, BrandButton, CardHead, GlassCard } from '@/components/ui'
import {
  ENHANCE_PRESETS,
  decodeAudioFile,
  renderEnhanced,
  createLivePlayer,
  audioBufferToWav,
  formatSeconds,
  type EnhanceParams,
} from '@/lib/audioEngine'

type PlayMode = 'none' | 'original' | 'enhanced'

export function VoiceEnhancePage() {
  const [presetId, setPresetId] = useState('indoor')
  const [fileName, setFileName] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)
  const [status, setStatus] = useState<string>('')
  const [playMode, setPlayMode] = useState<PlayMode>('none')
  const [busy, setBusy] = useState(false)

  const origBufRef = useRef<AudioBuffer | null>(null)
  const enhancedBufRef = useRef<AudioBuffer | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<AudioBufferSourceNode | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const preset = ENHANCE_PRESETS[presetId]

  const stopPlayback = () => {
    if (sourceRef.current) {
      try {
        sourceRef.current.stop()
      } catch {
        /* already stopped */
      }
      sourceRef.current = null
    }
    setPlayMode('none')
  }

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    stopPlayback()
    enhancedBufRef.current = null
    setBusy(true)
    setStatus('正在解码音频…')
    try {
      const buf = await decodeAudioFile(file)
      origBufRef.current = buf
      setFileName(file.name)
      setDuration(buf.duration)
      setStatus('已导入，可试听原声或应用增强')
    } catch {
      setStatus('解码失败：请换 mp3/wav/m4a 或带音轨的视频文件')
      setFileName(null)
    } finally {
      setBusy(false)
    }
  }

  // 处理（离线渲染增强后的音频）
  const applyEnhance = async (params: EnhanceParams) => {
    if (!origBufRef.current) return
    setBusy(true)
    setStatus('正在应用人声增强…')
    try {
      enhancedBufRef.current = await renderEnhanced(origBufRef.current, params)
      setStatus('增强完成，可对比试听或导出')
    } catch {
      setStatus('处理失败，请重试')
    } finally {
      setBusy(false)
    }
  }

  // 播放原声 / 增强后
  const play = async (mode: 'original' | 'enhanced') => {
    stopPlayback()
    const buffer =
      mode === 'original' ? origBufRef.current : enhancedBufRef.current
    if (!buffer) return
    if (!ctxRef.current) ctxRef.current = new AudioContext()
    const ctx = ctxRef.current
    if (ctx.state === 'suspended') await ctx.resume()
    // 增强已经离线渲染过，这里直接干放，不再二次处理
    const { source } = createLivePlayer(ctx, buffer, null)
    source.onended = () => setPlayMode('none')
    sourceRef.current = source
    source.start()
    setPlayMode(mode)
  }

  const exportWav = () => {
    if (!enhancedBufRef.current) return
    const blob = audioBufferToWav(enhancedBufRef.current)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `人声增强_${preset.name}.wav`
    a.click()
    URL.revokeObjectURL(url)
  }

  const hasFile = !!origBufRef.current
  const hasEnhanced = !!enhancedBufRef.current

  return (
    <div className="pb-10">
      <TopBar title="人声增强" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          让人声更<span className="text-gradient">清晰耐听</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1 leading-relaxed">
          导入音频/视频，选预设，浏览器本地真实处理，可对比试听并导出
        </p>

        {/* 导入区 */}
        <GlassCard className="p-4 mt-4 text-center border-dashed">
          <p className="text-2xl mb-1">🎙️</p>
          <p className="text-sm font-medium">
            {fileName ?? '导入音频 / 视频'}
          </p>
          <p className="text-[11px] text-[var(--color-text-dim)] mt-1">
            {hasFile
              ? `时长 ${formatSeconds(duration)} · 全程本地处理，不上传`
              : '支持 mp3 / wav / m4a / mp4 等带音轨文件'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,video/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={busy}
            className="glass rounded-xl px-4 py-2 text-xs mt-3 disabled:opacity-40"
          >
            {hasFile ? '重新选择文件' : '选择文件'}
          </button>
        </GlassCard>

        {/* 预设选择 */}
        <div className="grid grid-cols-2 gap-2.5 mt-4">
          {Object.entries(ENHANCE_PRESETS).map(([id, p]) => (
            <button
              key={id}
              onClick={() => {
                setPresetId(id)
                if (hasFile) applyEnhance(p.params)
              }}
              className={`text-left glass rounded-xl p-3 border transition ${
                presetId === id
                  ? 'border-[rgba(53,224,212,0.5)] bg-[rgba(53,224,212,0.08)]'
                  : 'border-[var(--color-line)]'
              }`}
            >
              <p className="text-sm font-semibold">{p.name}</p>
              <p className="text-[10px] text-[var(--color-text-dim)] mt-0.5">
                {p.scene}
              </p>
            </button>
          ))}
        </div>

        {/* 处理 + 试听 */}
        <GlassCard className="p-3.5 mt-3" glow={hasFile}>
          <CardHead icon="🎛️" title="处理与试听" />

          {!hasFile ? (
            <p className="text-xs text-[var(--color-text-dim)] text-center py-4">
              先导入一段音频或视频
            </p>
          ) : (
            <>
              <BrandButton
                className="w-full"
                disabled={busy}
                onClick={() => applyEnhance(preset.params)}
              >
                {busy ? '处理中…' : `✨ 应用「${preset.name}」增强`}
              </BrandButton>

              <div className="flex gap-2.5 mt-2.5">
                <button
                  onClick={() =>
                    playMode === 'original' ? stopPlayback() : play('original')
                  }
                  className="glass rounded-xl py-2.5 text-xs flex-1"
                >
                  {playMode === 'original' ? '⏸ 停止' : '▶ 原声'}
                </button>
                <button
                  onClick={() =>
                    playMode === 'enhanced' ? stopPlayback() : play('enhanced')
                  }
                  disabled={!hasEnhanced}
                  className="rounded-xl py-2.5 text-xs flex-1 btn-teal disabled:opacity-40"
                >
                  {playMode === 'enhanced' ? '⏸ 停止' : '▶ 增强后'}
                </button>
              </div>

              {status && (
                <p className="text-[11px] text-[var(--color-text-soft)] text-center mt-2.5">
                  {status}
                </p>
              )}

              {hasEnhanced && (
                <button
                  onClick={exportWav}
                  className="w-full glass rounded-xl py-2.5 text-sm mt-2.5"
                >
                  ⬇ 导出增强后的音频 (WAV)
                </button>
              )}
            </>
          )}
        </GlassCard>

        {/* 当前预设参数 */}
        <GlassCard className="p-3.5 mt-3">
          <div className="flex items-center mb-2">
            <CardHead icon="📊" title={`${preset.name} · 实际参数`} />
            <Badge tone="success" className="ml-auto">
              真实生效
            </Badge>
          </div>
          <div className="space-y-1.5 text-xs">
            <ParamRow k="高通滤波" v={`${preset.params.highpassHz} Hz`} />
            <ParamRow
              k="清晰度提升"
              v={`+${preset.params.presenceGain}dB @ ${preset.params.presenceHz}Hz`}
            />
            <ParamRow
              k="低频温暖"
              v={`${preset.params.warmthGain >= 0 ? '+' : ''}${preset.params.warmthGain}dB @ ${preset.params.warmthHz}Hz`}
            />
            <ParamRow
              k="压缩"
              v={`${preset.params.compThreshold}dB · ${preset.params.compRatio}:1`}
            />
            <ParamRow k="补偿增益" v={`+${preset.params.makeupGain}dB`} />
            <ParamRow k="齿音消除" v={preset.params.deEss ? '开启' : '关闭'} />
          </div>
        </GlassCard>

        <p className="text-[10px] text-[var(--color-text-dim)] mt-3 text-center leading-relaxed">
          全部处理在你的设备本地完成，音频不会上传到任何服务器
        </p>
      </div>
    </div>
  )
}

function ParamRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-1.5 last:border-0">
      <span className="text-[var(--color-text-dim)]">{k}</span>
      <span className="text-[var(--color-text)] font-medium">{v}</span>
    </div>
  )
}
