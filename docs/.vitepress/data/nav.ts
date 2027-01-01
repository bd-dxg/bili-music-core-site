import type { DefaultTheme } from 'vitepress'
import { ISSUES_URL, REPO_URL } from './site'

/**
 * VitePress 自己渲染的文字：nav / 搜索框 / 页脚 / 404 等。
 * 首页正文与组件文案在 `data/copy/zh.ts`。
 */
export const themeConfig: DefaultTheme.Config = {
  nav: [{ text: '首页', link: '/' }],
  search: { provider: 'local' },
  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一篇', next: '下一篇' },
  lastUpdated: { text: '最后更新于', formatOptions: { dateStyle: 'medium' } },
  returnToTopLabel: '回到顶部',
  sidebarMenuLabel: '菜单',
  langMenuLabel: '语言',
  externalLinkIcon: true,
  notFound: {
    title: '页面不存在',
    quote: '这个地址没有内容，回到首页看看。',
    linkLabel: '回到首页',
    linkText: '回到首页',
  },
  footer: {
    message: `Rust + Slint 原生界面 · <a href="${REPO_URL}" target="_blank" rel="noopener">源码</a> · <a href="${ISSUES_URL}" target="_blank" rel="noopener">问题反馈</a>`,
    copyright: '© bili-music-core',
  },
}
