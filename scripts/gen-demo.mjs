// 生成主题化演示图（SVG）铺满所有图片位，方便预览"填满素材后的样子"。
// 真实素材放进 src/assets/media 后会自动覆盖这些演示图。
// 运行：node scripts/gen-demo.mjs

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const outDir = path.join(root, 'src/assets/demo')
fs.mkdirSync(outDir, { recursive: true })

// ---------- 读取数据源 ----------
const tplSrc = fs.readFileSync(path.join(root, 'src/data/templates.ts'), 'utf8')
const techSrc = fs.readFileSync(path.join(root, 'src/data/techniques.ts'), 'utf8')

// 解析模板：每个 { id, name, shots: [...] }
const templates = []
{
  // 以 "id: 'tpl_xxx'" 为锚点切块，每块到下一个模板 id 之前
  const idRe = /id:\s*'(tpl_[\w]+)'/g
  const matches = [...tplSrc.matchAll(idRe)]
  for (let i = 0; i < matches.length; i++) {
    const id = matches[i][1]
    const start = matches[i].index
    const end = i + 1 < matches.length ? matches[i + 1].index : tplSrc.length
    const block = tplSrc.slice(start, end)
    // 模板名是块内第一个 name: '...'
    const name = block.match(/name:\s*'([^']+)'/)?.[1]
    if (!name) continue
    const shotTitles = [...block.matchAll(/shot_title:\s*'([^']+)'/g)].map(
      (m) => m[1]
    )
    templates.push({ id, name, shots: shotTitles })
  }
}

// 解析技法：每个 { id, name_cn, category }
const techniques = []
{
  const re = /id:\s*'(tech_[\w]+)',\s*name_cn:\s*'([^']+)',\s*name_en:\s*'([^']+)',\s*category:\s*'([\w]+)'/g
  let m
  while ((m = re.exec(techSrc))) {
    techniques.push({ id: m[1], name_cn: m[2], name_en: m[3], category: m[4] })
  }
}

console.log(`解析到 ${templates.length} 个模板，${techniques.length} 个技法`)

// ---------- 主题配色（按类型/分类给不同渐变） ----------
const PALETTES = {
  coffee: ['#3a2a1c', '#6b4a2a'],
  product: ['#1a1f2e', '#3a2e55'],
  drama: ['#2a1422', '#5a1f3a'],
  travel: ['#0f2a2e', '#1f5a55'],
  talk: ['#1a2030', '#2b4a7a'],
  store: ['#241a10', '#5a3a1f'],
  default: ['#0e1622', '#1f3a55'],
  teal: ['#08201e', '#15564f'],
  blue: ['#0a1626', '#1f3f7a'],
  rose: ['#241018', '#5a1f3a'],
}

function pickPaletteForTpl(id) {
  if (id.includes('coffee') || id.includes('store') || id.includes('restaurant') || id.includes('bar') || id.includes('clothing')) return PALETTES.store
  if (id.includes('prod')) return PALETTES.product
  if (id.includes('drama')) return PALETTES.drama
  if (id.includes('travel') || id.includes('oner') || id.includes('city')) return PALETTES.travel
  if (id.includes('talk')) return PALETTES.talk
  return PALETTES.default
}

const CAT_PALETTE = {
  shot_size: PALETTES.blue,
  framing: PALETTES.teal,
  angle: PALETTES.product,
  composition: PALETTES.travel,
  movement: PALETTES.talk,
  lens: PALETTES.default,
  lighting: PALETTES.rose,
  transition: PALETTES.drama,
  subtitle: PALETTES.blue,
  sound: PALETTES.teal,
}

const CAT_LABEL = {
  shot_size: '景别', framing: '框景', angle: '角度', composition: '构图',
  movement: '运镜', lens: '焦段', lighting: '灯光', transition: '转场',
  subtitle: '字幕', sound: '声音',
}

// ---------- SVG 生成 ----------
function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// 视觉长度：中文算 1，英文/数字/标点算 0.55（用于估算宽度）
function visualLen(s) {
  let n = 0
  for (const ch of s) n += /[\u4e00-\u9fa5]/.test(ch) ? 1 : 0.55
  return n
}

// 按每行最大视觉长度折行，最多两行，超出加省略号
function wrapText(text, maxVisualPerLine) {
  if (visualLen(text) <= maxVisualPerLine) return [text]
  const lines = []
  let cur = ''
  let curLen = 0
  for (const ch of text) {
    const cl = /[\u4e00-\u9fa5]/.test(ch) ? 1 : 0.55
    if (curLen + cl > maxVisualPerLine && cur) {
      lines.push(cur)
      cur = ''
      curLen = 0
      if (lines.length === 2) break // 最多两行
    }
    cur += ch
    curLen += cl
  }
  if (lines.length < 2 && cur) lines.push(cur)
  return lines.slice(0, 2)
}

// 通用海报 SVG（标题自适应字号 + 自动折行，避免溢出被切）
function poster({ w, h, c1, c2, badge, title, sub, kind = 'image', accent = '#35e0d4' }) {
  const cx = w / 2
  const playIcon =
    kind === 'video'
      ? `<g transform="translate(${cx},${h * 0.38})">
           <circle r="${Math.min(w, h) * 0.1}" fill="rgba(255,255,255,0.12)" stroke="${accent}" stroke-width="2"/>
           <path d="M -9 -14 L 16 0 L -9 14 Z" fill="#fff" opacity="0.9"/>
         </g>`
      : `<g transform="translate(${cx},${h * 0.38})" opacity="0.85">
           <rect x="-26" y="-20" width="52" height="40" rx="6" fill="none" stroke="${accent}" stroke-width="2"/>
           <circle cx="-8" cy="-4" r="6" fill="${accent}"/>
           <path d="M -22 16 L -4 -2 L 8 10 L 16 2 L 22 16 Z" fill="rgba(255,255,255,0.5)"/>
         </g>`

  // 标题自适应：每行最大视觉长度（按画布宽度估算），超长折两行
  const maxVisual = (w * 0.86) / (w * 0.072) // 以基准字号估算每行可容纳的视觉长度
  const titleLines = wrapText(title, maxVisual)
  const longest = Math.max(...titleLines.map(visualLen), 1)
  // 字号 = 可用宽度 / 最长行视觉长度，限制上下限
  let fontSize = Math.min(w * 0.09, (w * 0.86) / longest)
  fontSize = Math.max(fontSize, w * 0.052)
  const lineH = fontSize * 1.16
  const titleTop = h * 0.8 - ((titleLines.length - 1) * lineH) / 2

  const titleSvg = titleLines
    .map(
      (line, i) =>
        `<text x="${cx}" y="${(titleTop + i * lineH).toFixed(1)}" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="800" font-size="${fontSize.toFixed(1)}" fill="#fff">${esc(line)}</text>`
    )
    .join('\n    ')

  const subY = titleTop + (titleLines.length - 1) * lineH + fontSize * 0.95
  const badgeW = Math.max(54, visualLen(badge ?? '') * (w * 0.03) + 22)

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="vig" cx="0.5" cy="0.42" r="0.75">
      <stop offset="0.5" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
    </radialGradient>
    <pattern id="grid" width="${w / 9}" height="${w / 9}" patternUnits="userSpaceOnUse">
      <path d="M ${w / 9} 0 L 0 0 0 ${w / 9}" fill="none" stroke="#fff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#grid)"/>
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  ${playIcon}
  ${badge ? `<g transform="translate(${w * 0.06},${h * 0.06})">
     <rect x="0" y="0" rx="9" ry="9" width="${badgeW.toFixed(0)}" height="26" fill="rgba(0,0,0,0.35)" stroke="${accent}" stroke-opacity="0.5"/>
     <text x="${(badgeW / 2).toFixed(0)}" y="18" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="14" fill="${accent}">${esc(badge)}</text>
   </g>` : ''}
  <g>
    ${titleSvg}
    ${sub ? `<text x="${cx}" y="${subY.toFixed(1)}" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="${Math.round(w * 0.045)}" fill="rgba(255,255,255,0.7)">${esc(sub)}</text>` : ''}
  </g>
</svg>`
}

function write(name, svg) {
  fs.writeFileSync(path.join(outDir, name + '.svg'), svg, 'utf8')
}

let count = 0

// 模板：封面(9:16) + 每个镜头示例图(9:16)
for (const tpl of templates) {
  const [c1, c2] = pickPaletteForTpl(tpl.id)
  write(`${tpl.id}_cover`, poster({ w: 540, h: 960, c1, c2, badge: '模板', title: tpl.name, sub: `${tpl.shots.length} 个镜头` }))
  count++
  tpl.shots.forEach((title, i) => {
    write(`${tpl.id}_s${i + 1}_img`, poster({ w: 540, h: 960, c1, c2, badge: `镜头 ${i + 1}`, title, sub: '' }))
    count++
  })
}

// 技法：封面(4:3) + 错误(9:16) + 正确(9:16)
for (const tc of techniques) {
  const [c1, c2] = CAT_PALETTE[tc.category] ?? PALETTES.default
  const catLabel = CAT_LABEL[tc.category] ?? ''
  write(`${tc.id}_cover`, poster({ w: 800, h: 600, c1, c2, badge: catLabel, title: tc.name_cn, sub: tc.name_en }))
  write(`${tc.id}_bad`, poster({ w: 540, h: 960, c1: '#2a1418', c2: '#4a1f2a', badge: '✕ 普通拍法', title: tc.name_cn, sub: '常见错误', accent: '#ff5a7a' }))
  write(`${tc.id}_good`, poster({ w: 540, h: 960, c1, c2, badge: '✓ 正确拍法', title: tc.name_cn, sub: '推荐做法' }))
  count += 3
}

// 视频库：封面(16:9)
const videosSrc = fs.readFileSync(path.join(root, 'src/data/videos.ts'), 'utf8')
const VID_PALETTE = {
  case: PALETTES.store,
  tutorial: PALETTES.blue,
  bts: PALETTES.product,
  inspiration: PALETTES.teal,
}
const VID_LABEL = {
  case: '成片案例', tutorial: '技巧教学', bts: '幕后花絮', inspiration: '灵感速览',
}
{
  const idRe = /id:\s*'(vid_[\w]+)'/g
  const matches = [...videosSrc.matchAll(idRe)]
  for (let i = 0; i < matches.length; i++) {
    const id = matches[i][1]
    const start = matches[i].index
    const end = i + 1 < matches.length ? matches[i + 1].index : videosSrc.length
    const block = videosSrc.slice(start, end)
    const title = block.match(/title:\s*'([^']+)'/)?.[1]
    const category = block.match(/category:\s*'(\w+)'/)?.[1]
    if (!title) continue
    const [c1, c2] = VID_PALETTE[category] ?? PALETTES.default
    write(`${id}_cover`, poster({ w: 960, h: 540, c1, c2, badge: VID_LABEL[category] ?? '视频', title, sub: '', kind: 'video' }))
    count++
  }
}

console.log(`✅ 已生成 ${count} 张演示图到 src/assets/demo/`)
