import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type HeadConfig } from 'vitepress'
import { REPO_URL } from './data/site'
import { description, siteTitle } from './data/copy/zh'
import { themeConfig } from './data/nav'

/** 站点域名由环境变量提供，未设置时不生成 og:url / sitemap / robots 的 sitemap 行 */
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, '')
/** 子路径部署时通过 BASE 覆盖，默认部署在根路径；`withBase` 需要带尾斜杠。
 *  注意 `themeConfig.logo` 会自动再加一次 base，所以 logo 里只写不带前缀的路径。 */
const base = `${(process.env.BASE ?? '/').replace(/\/+$/, '')}/`

const head: HeadConfig[] = [
  ['link', { rel: 'icon', type: 'image/png', href: `${base}images/app-icon.png` }],
  ['meta', { name: 'theme-color', content: '#1a237e' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: siteTitle }],
  ['meta', { property: 'og:image', content: `${siteUrl ?? ''}${base}images/hero.webp` }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
]
if (siteUrl) {
  head.push(['meta', { property: 'og:url', content: `${siteUrl}${base}` }])
}

export default defineConfig({
  lang: 'zh-CN',
  title: siteTitle,
  description,
  base,
  lastUpdated: true,
  appearance: false,
  head,
  sitemap: siteUrl ? { hostname: siteUrl } : undefined,
  markdown: {
    // 站外链接统一新窗口打开
    externalLinks: { target: '_blank', rel: 'noopener' },
  },
  transformHead({ pageData }) {
    const tags: HeadConfig[] = []
    const title = pageData.frontmatter.title
    const pageDescription = pageData.frontmatter.description
    if (title) tags.push(['meta', { property: 'og:title', content: title }])
    if (pageDescription) {
      tags.push(['meta', { property: 'og:description', content: pageDescription }])
      tags.push(['meta', { name: 'twitter:description', content: pageDescription }])
    }
    return tags
  },
  async buildEnd(siteConfig) {
    const lines = ['User-agent: *', 'Allow: /', '']
    if (siteUrl) lines.push(`Sitemap: ${siteUrl}${base}sitemap.xml`, '')
    await writeFile(resolve(siteConfig.outDir, 'robots.txt'), lines.join('\n'), 'utf8')
  },
  themeConfig: {
    ...themeConfig,
    // logo 由 VitePress 自己调 withBase，这里写相对 public 的路径，不能再拼 base
    logo: 'images/app-icon.png',
    socialLinks: [{ icon: 'github', link: REPO_URL, ariaLabel: 'GitHub' }],
  },
})
