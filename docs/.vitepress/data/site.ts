/**
 * 产品事实的唯一来源，只放与界面语言无关的内容：版本号、链接、实测数值、首屏海报尺寸。
 * 文字在 `data/copy/zh.ts`；截图清单在 `data/demo.ts`；本次更新条目在 `data/release.ts`。
 *
 * 数据出处：
 * - 体积 / 内存：产品仓库 `README.md`「性能与资源占用」与 `docs/PHASE7_VERIFICATION.md`
 * - 版本与下载：产品仓库 `Cargo.toml` 与 GitHub Releases（v1.1.0 资产名与体积已核对）
 */

export interface StatFact {
  /** 文案层 `copy.stats` 的键 */
  key: string
  /** 用于 CountUp 的原始字符串，保留原始小数位 */
  value: string
  /** 与语言无关的单位 */
  unit: string
}

export const REPO_URL = 'https://github.com/bd-dxg/bili-music-core'
export const RELEASES_URL = `${REPO_URL}/releases`
export const ISSUES_URL = `${REPO_URL}/issues`
export const REFERENCE_URL = 'https://github.com/licpp/BiliMusic-Desktop'

/** 当前版本号（由作者维护：改这里，下载地址与徽标同步变） */
export const VERSION = 'v1.1.0'

/** 当前版本的 Release 页面 */
export const RELEASE_URL = `${RELEASES_URL}/tag/${VERSION}`

const ASSET_NAME = `bili-music-core-${VERSION}-win-x64.exe`

/** GitHub 官方下载地址 */
export const DOWNLOAD_URL = `${REPO_URL}/releases/download/${VERSION}/${ASSET_NAME}`

/** 国内加速站前缀（只做转发，文件与 GitHub 上的完全一致） */
export const MIRROR_PREFIX = 'https://v4.gh-proxy.org/'

/** 走加速站的下载地址 */
export const DOWNLOAD_MIRROR_URL = `${MIRROR_PREFIX}${DOWNLOAD_URL}`

/** 下载卡片里与语言无关的部分（说明文字在文案层） */
export const downloadInfo = {
  platform: 'Windows 10 / 11 x64',
  packageSize: '21 MB',
} as const

/** 首屏海报：`/images/hero.webp`，尺寸为图片真实像素 */
export const hero = { src: '/images/hero.webp', width: 1672, height: 941 } as const

export const stats: StatFact[] = [
  { key: 'idleMemory', value: '8', unit: 'MB' },
  { key: 'playMemory', value: '12', unit: 'MB' },
  { key: 'process', value: '1', unit: '个进程' },
  { key: 'fileSize', value: '21', unit: 'MB' },
  { key: 'webview', value: '0', unit: 'MB' },
  { key: 'runtime', value: '0', unit: '个' },
]
