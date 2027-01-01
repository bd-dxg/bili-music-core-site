/**
 * demo-strip 图片与尺寸：由产品仓库 assets/screenshots 直接复制，不裁剪、不改内容。
 * 数值为图片真实像素，改图时必须同步这一行。
 */
export interface DemoImage {
  /** 文案层 `copy.demoImages` 的键 */
  id: 'main' | 'settings'
  src: string
  width: number
  height: number
}

export const demoImages: DemoImage[] = [
  { id: 'main', src: '/images/main-window.webp', width: 1040, height: 700 },
  { id: 'settings', src: '/images/settings-dialog.webp', width: 1040, height: 700 },
]
