/**
 * 「这次改了什么」：当前版本（site.ts 的 VERSION）的发布说明。
 * 内容逐条取自产品仓库 docs/release-notes/v1.1.0.md，只改措辞不改事实。
 */

export interface ReleaseChange {
  icon: 'longshot' | 'library' | 'palette' | 'update' | 'ui' | 'audio' | 'external' | 'list' | 'hash' | 'search' | 'unlock'
  /** 标签文字：新功能 / 优化 / 修复 */
  kind: 'new' | 'opt' | 'fix'
  title: string
  body: string
}

export const releaseChanges: ReleaseChange[] = [
  {
    icon: 'external',
    kind: 'new',
    title: 'BV 号点开就是原视频',
    body: '搜索页、歌单、音乐库、最近播放里的 BV 号都能点击，直接用浏览器打开 B 站原视频；多 P 歌曲会自动定位到对应分 P。',
  },
  {
    icon: 'list',
    kind: 'new',
    title: '搜索识别多 P 合集',
    body: '列表里显示「[合集] N 首」和展开箭头：可以整个合集一起勾选，也可以展开后单独挑几首。',
  },
  {
    icon: 'hash',
    kind: 'new',
    title: '分 P 序号随歌曲入库',
    body: '歌曲带分 P 序号入库，在列表里打开原视频时能精确跳转。',
  },
  {
    icon: 'audio',
    kind: 'fix',
    title: '切换音频输出设备后能继续播',
    body: '修复切换 Windows 默认音频输出设备（如从有线音箱切到蓝牙音响）后无法继续播放。',
  },
  {
    icon: 'search',
    kind: 'fix',
    title: '带分 P 参数的链接能搜到',
    body: '修复带分 P 参数的链接搜索时提示「没有找到相关视频」的问题。',
  },
  {
    icon: 'unlock',
    kind: 'fix',
    title: '合集条目不再被锁住',
    body: '修复合集里第一首歌已在库时整个合集条目被锁住、点不开的问题。',
  },
]
