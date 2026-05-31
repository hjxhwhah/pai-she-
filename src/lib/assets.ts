// 素材自动接入：扫描 src/assets/media 下的文件，按文件名（不含扩展名）建立映射。
// 用户把按命名规范生成的素材放进该目录即可自动显示，无需改代码。
//
// 另有 src/assets/demo 演示图作为兜底：当 media 里没有对应真实素材时，
// 用演示图占位预览；放入真实素材后会自动覆盖演示图。
// 后台「素材就位」统计只计真实素材（hasRealAsset），不受演示图影响。

const realModules = import.meta.glob(
  '../assets/media/*.{jpg,jpeg,png,webp,mp4}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>

const demoModules = import.meta.glob(
  '../assets/demo/*.{svg,jpg,jpeg,png,webp,mp4}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>

function buildMap(modules: Record<string, string>): Record<string, string> {
  const map: Record<string, string> = {}
  for (const path in modules) {
    const file = path.split('/').pop() ?? ''
    const name = file.replace(/\.[^.]+$/, '')
    map[name] = modules[path]
  }
  return map
}

const REAL_MAP = buildMap(realModules)
const DEMO_MAP = buildMap(demoModules)

/** 按基础名取素材 URL：真实素材优先，其次演示图，都没有返回 undefined */
export function asset(baseName?: string): string | undefined {
  if (!baseName) return undefined
  return REAL_MAP[baseName] ?? DEMO_MAP[baseName]
}

/** 是否已放入真实素材（后台进度统计用，演示图不计入） */
export function hasRealAsset(baseName?: string): boolean {
  if (!baseName) return false
  return baseName in REAL_MAP
}

// ===== 各类素材基础名生成（与素材清单命名一致） =====

export const templateCover = (id: string) => asset(`${id}_cover`)
export const templatePreview = (id: string) => asset(`${id}_preview`)
export const templateFull = (id: string) => asset(`${id}_full`)
export const shotImage = (tplId: string, shotNo: number) =>
  asset(`${tplId}_s${shotNo}_img`)
export const shotClip = (tplId: string, shotNo: number) =>
  asset(`${tplId}_s${shotNo}_clip`)

export const techCover = (id: string) => asset(`${id}_cover`)
export const techDemo = (id: string) => asset(`${id}_demo`)
export const techBad = (id: string) => asset(`${id}_bad`)
export const techGood = (id: string) => asset(`${id}_good`)
