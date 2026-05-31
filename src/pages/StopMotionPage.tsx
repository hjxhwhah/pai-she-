import { useEffect, useRef, useState } from 'react'
import { TopBar } from '@/components/AppLayout'
import { Badge, CardHead, GlassCard } from '@/components/ui'

// 洋葱皮定格动画（PRD 2.2 P1：轻量版）
export function StopMotionPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [streaming, setStreaming] = useState(false)
  const [frames, setFrames] = useState<string[]>([])
  const [onionOpacity, setOnionOpacity] = useState(0.4)
  const [fps, setFps] = useState(8)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 开启摄像头
  const startCamera = async () => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setStreaming(true)
      }
    } catch {
      setError('无法访问摄像头，请在支持的设备/浏览器中授权摄像头权限')
    }
  }

  // 停止摄像头
  const stopCamera = () => {
    const v = videoRef.current
    const stream = v?.srcObject as MediaStream | null
    stream?.getTracks().forEach((t) => t.stop())
    if (v) v.srcObject = null
    setStreaming(false)
  }

  useEffect(() => () => stopCamera(), [])

  // 拍一帧
  const capture = () => {
    const v = videoRef.current
    const c = canvasRef.current
    if (!v || !c) return
    c.width = v.videoWidth
    c.height = v.videoHeight
    const ctx = c.getContext('2d')
    if (!ctx) return
    ctx.drawImage(v, 0, 0, c.width, c.height)
    setFrames((f) => [...f, c.toDataURL('image/jpeg', 0.8)])
  }

  // 播放预览
  const [previewIdx, setPreviewIdx] = useState(0)
  useEffect(() => {
    if (!playing || frames.length === 0) return
    const timer = setInterval(() => {
      setPreviewIdx((i) => (i + 1) % frames.length)
    }, 1000 / fps)
    return () => clearInterval(timer)
  }, [playing, fps, frames.length])

  const lastFrame = frames[frames.length - 1]

  return (
    <div className="pb-10">
      <TopBar title="洋葱皮定格动画" />

      <div className="px-4 pt-4 fade-up">
        <h1 className="text-xl font-extrabold">
          一帧一帧，<span className="text-gradient">让静物动起来</span>
        </h1>
        <p className="text-xs text-[var(--color-text-soft)] mt-1 leading-relaxed">
          半透明显示上一帧（洋葱皮），对齐后再拍下一帧
        </p>

        {/* 取景 / 预览区 */}
        <div className="relative mt-4 rounded-2xl overflow-hidden bg-black" style={{ aspectRatio: '9/16' }}>
          {/* 摄像头画面 */}
          <video
            ref={videoRef}
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
            style={{ display: streaming && !playing ? 'block' : 'none' }}
          />
          {/* 洋葱皮：上一帧叠加 */}
          {streaming && !playing && lastFrame && (
            <img
              src={lastFrame}
              alt="上一帧"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ opacity: onionOpacity }}
            />
          )}
          {/* 播放预览 */}
          {playing && frames[previewIdx] && (
            <img
              src={frames[previewIdx]}
              alt="预览"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {/* 未开启时的占位 */}
          {!streaming && !playing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6">
              <span className="text-3xl">🧅</span>
              <p className="text-sm text-[var(--color-text-soft)]">
                开启摄像头开始逐帧拍摄
              </p>
              {error && (
                <p className="text-[11px] text-[var(--color-accent)] mt-1">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
        <canvas ref={canvasRef} className="hidden" />

        {/* 帧计数 */}
        <div className="flex items-center justify-between mt-3">
          <Badge tone="brand">已拍 {frames.length} 帧</Badge>
          {frames.length > 0 && (
            <span className="text-[11px] text-[var(--color-text-dim)]">
              约 {(frames.length / fps).toFixed(1)} 秒 @ {fps}fps
            </span>
          )}
        </div>

        {/* 控制区 */}
        <div className="flex gap-2 mt-3">
          {!streaming ? (
            <button
              onClick={startCamera}
              className="btn-brand rounded-xl px-4 py-3 text-sm flex-1"
            >
              📷 开启摄像头
            </button>
          ) : (
            <>
              <button
                onClick={capture}
                disabled={playing}
                className="btn-brand rounded-xl px-4 py-3 text-sm flex-1 disabled:opacity-40"
              >
                📸 拍这一帧
              </button>
              <button
                onClick={stopCamera}
                className="glass rounded-xl px-4 py-3 text-sm"
              >
                关闭
              </button>
            </>
          )}
        </div>

        {frames.length > 0 && (
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => {
                setPlaying((p) => !p)
                setPreviewIdx(0)
              }}
              className="glass rounded-xl px-4 py-2.5 text-sm flex-1"
            >
              {playing ? '⏸ 停止预览' : '▶ 播放预览'}
            </button>
            <button
              onClick={() => setFrames((f) => f.slice(0, -1))}
              disabled={playing}
              className="glass rounded-xl px-4 py-2.5 text-sm disabled:opacity-40"
            >
              ↩ 删除上一帧
            </button>
          </div>
        )}

        {/* 设置 */}
        <GlassCard className="p-3.5 mt-3">
          <CardHead icon="🎚️" title="拍摄设置" />
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[var(--color-text-soft)]">
                洋葱皮透明度
              </span>
              <span className="text-xs text-[var(--color-brand)]">
                {Math.round(onionOpacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              value={onionOpacity * 100}
              onChange={(e) => setOnionOpacity(Number(e.target.value) / 100)}
              className="w-full accent-[var(--color-brand)]"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[var(--color-text-soft)]">
                播放帧率
              </span>
              <span className="text-xs text-[var(--color-brand)]">{fps} fps</span>
            </div>
            <input
              type="range"
              min={4}
              max={24}
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-full accent-[var(--color-brand)]"
            />
          </div>
        </GlassCard>

        {/* 帧序列缩略图 */}
        {frames.length > 0 && (
          <div className="mt-3">
            <p className="text-xs text-[var(--color-text-soft)] mb-2">
              帧序列
            </p>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {frames.map((f, i) => (
                <img
                  key={i}
                  src={f}
                  alt={`帧 ${i + 1}`}
                  className="h-16 w-auto rounded-lg shrink-0 border border-[var(--color-line)]"
                />
              ))}
            </div>
          </div>
        )}

        <GlassCard className="p-3.5 mt-3">
          <CardHead icon="💡" title="拍摄技巧" />
          <ul className="space-y-1.5">
            {[
              '把手机固定在三脚架上，不要移动机位',
              '每帧只移动物体一点点，移动越小越顺滑',
              '保持光线稳定，避免忽明忽暗',
              '一般 8–12fps 即可有流畅的定格效果',
            ].map((t) => (
              <li
                key={t}
                className="text-xs text-[var(--color-text-soft)] flex gap-2"
              >
                <span className="text-[var(--color-brand)]">•</span>
                {t}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  )
}
