/**
 * 「这次改了什么」：当前版本（site.ts 的 VERSION）的发布说明。
 * 内容逐条取自产品仓库 docs/release-notes/v1.0.0.md，只改措辞不改事实。
 */

export interface ReleaseChange {
  icon: 'longshot' | 'library' | 'palette' | 'update' | 'ui' | 'audio'
  /** 标签文字：新功能 / 优化 / 修复 */
  kind: 'new' | 'opt' | 'fix'
  title: string
  body: string
}

export const releaseChanges: ReleaseChange[] = [
  {
    icon: 'longshot',
    kind: 'new',
    title: 'B 站多 P 合集按分 P 添加',
    body: '链接带 p= 参数时直接定位到对应分 P；只给裸 BV 号会展开成多首候选供勾选，分 P 歌名自动剥掉「7.年少有为」这类序号前缀。',
  },
  {
    icon: 'library',
    kind: 'opt',
    title: '「我喜欢的」统一为系统歌单',
    body: '显示歌曲数量并支持拖拽排序，不可重命名或删除；在最近播放等视图里也能把歌曲加进歌单。',
  },
  {
    icon: 'palette',
    kind: 'new',
    title: '深浅色跟随系统',
    body: '启动时读取 Windows 主题，在系统设置里切深浅色界面会即时跟随，不用重启。',
  },
  {
    icon: 'update',
    kind: 'new',
    title: '自动检查更新',
    body: '新版本在后台静默下载，退出时替换文件、下次启动生效；下载走 gh-proxy 加速，国内网络也能完成。',
  },
  {
    icon: 'ui',
    kind: 'opt',
    title: '界面与文案统一',
    body: '统一最小字号 14 px，修正无障碍标注与文案一致性；标题栏只保留关闭按钮。',
  },
]
