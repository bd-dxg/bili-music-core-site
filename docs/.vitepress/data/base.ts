import { withBase } from 'vitepress'

/**
 * 把站内静态资源路径（如 `/images/hero.webp`）拼上部署 base。
 * 数据层只写 `/images/...`，组件渲染时必须过一遍这里，子路径部署才不会丢图。
 */
export function basePath(path: string): string {
  return withBase(path)
}
