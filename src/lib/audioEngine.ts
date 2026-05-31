// 真实音频处理引擎（Web Audio API）
// 支持：解码音频文件 → 构建滤波/EQ/压缩处理链 → 离线渲染 → 导出 WAV

export interface EnhanceParams {
  highpassHz: number // 高通滤波截止频率（去低频嗡声/风噪）
  presenceHz: number // 人声清晰度提升中心频率
  presenceGain: number // 提升增益 dB
  warmthHz: number // 低频温暖中心频率
  warmthGain: number // 温暖增益 dB
  compThreshold: number // 压缩阈值 dB
  compRatio: number // 压缩比
  makeupGain: number // 补偿增益 dB（线性前转换）
  deEss: boolean // 齿音消除（6-8kHz 轻微衰减）
}

// 预设映射到真实参数
export const ENHANCE_PRESETS: Record<string, { name: string; scene: string; params: EnhanceParams }> = {
  indoor: {
    name: '室内口播',
    scene: '安静房间 / 书房录制',
    params: { highpassHz: 80, presenceHz: 4000, presenceGain: 3, warmthHz: 200, warmthGain: 1, compThreshold: -22, compRatio: 3, makeupGain: 2, deEss: true },
  },
  outdoor: {
    name: '户外探店',
    scene: '有风声 / 环境嘈杂',
    params: { highpassHz: 130, presenceHz: 3500, presenceGain: 4, warmthHz: 220, warmthGain: 0, compThreshold: -26, compRatio: 4, makeupGain: 4, deEss: true },
  },
  emotion: {
    name: '情绪独白',
    scene: '低声细语 / 抒情',
    params: { highpassHz: 70, presenceHz: 4500, presenceGain: 1.5, warmthHz: 180, warmthGain: 2.5, compThreshold: -18, compRatio: 2, makeupGain: 1.5, deEss: false },
  },
  broadcast: {
    name: '播音磁性',
    scene: '需要厚重权威感',
    params: { highpassHz: 90, presenceHz: 4000, presenceGain: 2, warmthHz: 150, warmthGain: 3, compThreshold: -24, compRatio: 4, makeupGain: 3, deEss: true },
  },
}

const dbToGain = (db: number) => Math.pow(10, db / 20)

/** 解码文件为 AudioBuffer（视频文件会提取其音轨） */
export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const arrayBuf = await file.arrayBuffer()
  const ctx = new AudioContext()
  const audioBuf = await ctx.decodeAudioData(arrayBuf)
  await ctx.close()
  return audioBuf
}

/** 在给定的 AudioContext 上构建处理链，返回入口节点与出口节点 */
function buildChain(
  ctx: BaseAudioContext,
  source: AudioNode,
  p: EnhanceParams
): AudioNode {
  // 高通：去低频噪声
  const highpass = ctx.createBiquadFilter()
  highpass.type = 'highpass'
  highpass.frequency.value = p.highpassHz

  // 温暖：低频 peaking
  const warmth = ctx.createBiquadFilter()
  warmth.type = 'peaking'
  warmth.frequency.value = p.warmthHz
  warmth.Q.value = 1
  warmth.gain.value = p.warmthGain

  // 清晰度：中高频 peaking
  const presence = ctx.createBiquadFilter()
  presence.type = 'peaking'
  presence.frequency.value = p.presenceHz
  presence.Q.value = 1.2
  presence.gain.value = p.presenceGain

  // 齿音消除：6.5kHz 轻微衰减
  const deEss = ctx.createBiquadFilter()
  deEss.type = 'peaking'
  deEss.frequency.value = 6500
  deEss.Q.value = 2
  deEss.gain.value = p.deEss ? -4 : 0

  // 压缩
  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = p.compThreshold
  comp.ratio.value = p.compRatio
  comp.knee.value = 6
  comp.attack.value = 0.005
  comp.release.value = 0.18

  // 补偿增益
  const gain = ctx.createGain()
  gain.gain.value = dbToGain(p.makeupGain)

  source.connect(highpass)
  highpass.connect(warmth)
  warmth.connect(presence)
  presence.connect(deEss)
  deEss.connect(comp)
  comp.connect(gain)
  return gain
}

/** 离线渲染处理后的音频，返回新的 AudioBuffer */
export async function renderEnhanced(
  input: AudioBuffer,
  p: EnhanceParams
): Promise<AudioBuffer> {
  const offline = new OfflineAudioContext(
    input.numberOfChannels,
    input.length,
    input.sampleRate
  )
  const src = offline.createBufferSource()
  src.buffer = input
  const out = buildChain(offline, src, p)
  out.connect(offline.destination)
  src.start()
  return offline.startRendering()
}

/** 实时播放：构建一个可控的播放节点（返回 stop 方法） */
export function createLivePlayer(
  ctx: AudioContext,
  buffer: AudioBuffer,
  p: EnhanceParams | null
): { source: AudioBufferSourceNode } {
  const src = ctx.createBufferSource()
  src.buffer = buffer
  if (p) {
    const out = buildChain(ctx, src, p)
    out.connect(ctx.destination)
  } else {
    src.connect(ctx.destination)
  }
  return { source: src }
}

/** AudioBuffer → WAV (16-bit PCM) Blob */
export function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numCh = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const numFrames = buffer.length
  const bytesPerSample = 2
  const blockAlign = numCh * bytesPerSample
  const dataSize = numFrames * blockAlign
  const bufferSize = 44 + dataSize
  const ab = new ArrayBuffer(bufferSize)
  const view = new DataView(ab)

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i))
  }

  writeStr(0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, numCh, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * blockAlign, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, 16, true)
  writeStr(36, 'data')
  view.setUint32(40, dataSize, true)

  // 交错写入并裁剪到 [-1,1]
  const channels: Float32Array[] = []
  for (let c = 0; c < numCh; c++) channels.push(buffer.getChannelData(c))
  let offset = 44
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numCh; c++) {
      let sample = Math.max(-1, Math.min(1, channels[c][i]))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
      offset += 2
    }
  }
  return new Blob([ab], { type: 'audio/wav' })
}

export function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}
