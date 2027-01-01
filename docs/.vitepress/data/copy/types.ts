import type { DemoImage } from '../demo'

export type FeatureIcon =
  | 'search'
  | 'library'
  | 'queue'
  | 'tray'
  | 'media'
  | 'download'
  | 'shortcut'
  | 'resume'
  | 'update'

export interface Feature {
  /** 卡片图标，由组件映射为内联 svg */
  icon: FeatureIcon
  title: string
  text: string
}

/**
 * 站点文案接口：一个对象装下首页全部文字。
 * 与语言无关的事实（版本号、链接、数值、截图尺寸）在 `data/site.ts` / `data/demo.ts`
 * / `data/release.ts`。
 *
 * 文案红线：只写产品仓库（README / prd.md / docs 验证记录 / 发布说明）里查得到的事实，
 * 不编造用户数、下载量、评价，不点名对比竞品，「实测」不写成保证。
 */
export interface SiteCopy {
  /** 站点 meta description */
  description: string
  /** 浏览器标题后缀、导航左上角文字 */
  siteTitle: string

  /** 实测数字：key 与 site.ts 的 stats 对应 */
  stats: Record<string, { label: string; note: string }>
  statsFootnote: string

  /** 产品界面截图：key 与 demo.ts 的 demoImages 对应 */
  demoImages: Record<DemoImage['id'], { title: string; caption: string; alt: string }>

  release: {
    /** 徽标前缀，后面跟 site.ts 的 VERSION */
    latest: string
    title: string
    /** 含 {version} */
    more: string
    moreNote: string
  }

  features: Feature[]
  audiences: { title: string; description: string }[]
  reasons: { title: string; text: string }[]

  download: {
    /** 含 {version} */
    mirrorLabel: string
    officialLabel: string
    /** 含 {platform} {size} */
    meta: string
    /** 含 {host} */
    note: string
    allReleases: string
  }

  sections: {
    featuresTitle: string
    featuresLead: string
    statsTitle: string
    statsLead: string
    tourTitle: string
    tourLead: string
    tourTabsAria: string
    reasonsTitle: string
    reasonsLead: string
    audienceTitle: string
    audienceLead: string
    ossTitle: string
    ossIntro: string
    ossRepoText: string
    ossMid: string
    ossReferenceText: string
    ossOutro: string
    ossStackIntro: string
    ossIssuesText: string
    ossStackOutro: string
    downloadTitle: string
    downloadFootnote: string
    downloadFootnoteLink: string
    downloadFootnoteEnd: string
  }
}
