/** 简体中文文案：首页全部文字。数字、链接与图标在 data/ 下的 site / demo / release 三个文件里。 */
import type { SiteCopy } from './types'

export const description =
  '面向 Windows 的轻量 B 站音乐播放器：不跑浏览器内核，启动后空闲约 8 MB 内存，关掉窗口继续在托盘里播。'

export const siteTitle = 'bili-music-core'

export const stats: SiteCopy['stats'] = {
  idleMemory: { label: '启动空闲内存', note: '任务管理器「内存」列，实测约 8～9 MB' },
  playMemory: { label: '播放时内存', note: '播放 B 站音乐时约 11～12 MB' },
  process: { label: '应用主进程', note: '启动、播放、浸泡测试期间都只看到一个' },
  fileSize: { label: '单文件体积', note: '一个 exe 就是全部，删掉即卸载' },
  webview: { label: 'WebView2 运行时', note: '界面由 Slint 原生绘制，不嵌浏览器' },
  runtime: { label: '需要另装的运行时', note: '不依赖 .NET / Node.js / Chromium' },
}

export const statsFootnote =
  '以上是作者在自己机器上实测的值：私有内存约 9.8 MB（空闲）/ 14 MB（播放），任务管理器「内存」列会额外算上 Windows 共享系统模块页。不同环境会有差异。'

export const demoImages: SiteCopy['demoImages'] = {
  main: {
    title: '主界面',
    caption:
      '左侧是搜索、最近播放与歌单，中间是歌曲列表，底部一行固定播放栏：封面、歌名与 UP 主、红心、上一首 / 播放 / 下一首、进度、音量与播放模式。',
    alt: 'bili-music-core 主界面：左侧导航列出搜索歌曲、最近播放、我的歌单与本地缓存，中间是「你的眼神」的 B 站搜索结果列表，含标题、UP 主、播放量、BV 号与时长，底部是播放控制栏',
  },
  settings: {
    title: '设置',
    caption:
      '设置弹窗：关闭窗口时最小化到托盘还是直接退出、四个全局快捷键、开机启动、自动更新方式，右侧是版本号与检查更新。',
    alt: 'bili-music-core 设置弹窗：关闭窗口时可选最小化到托盘或直接退出，全局快捷键 Ctrl+Alt+P 等四项可修改，右侧是版本号、更新方式与检查更新按钮',
  },
}

export const release: SiteCopy['release'] = {
  latest: '最近一次更新',
  title: '这次改了什么',
  more: '{version} 完整发布说明',
  moreNote: '（在 GitHub Releases 查看）',
}

export const features: SiteCopy['features'] = [
  {
    icon: 'search',
    title: '搜 B 站就能听',
    text: '输关键词、BV 号或 B 站链接（含 b23.tv 短链）都能找到歌，结果带播放量与时长，勾一下批量加进歌单。',
  },
  {
    icon: 'library',
    title: '音乐库与歌单',
    text: '音乐库、红心收藏、自定义歌单各管一份，支持拖拽调顺序与多选批量操作；数据全在本地 SQLite，不做云端同步。',
  },
  {
    icon: 'queue',
    title: '播放队列',
    text: '加入队列、下一首播放、上下移动、单独移除或清空；列表循环、单曲循环、随机、顺序四种播放模式随时切。',
  },
  {
    icon: 'tray',
    title: '关窗不断播',
    text: '关掉主窗口只是收进系统托盘，播放继续；托盘菜单就能播放暂停、上一首下一首、重新打开窗口。',
  },
  {
    icon: 'media',
    title: '系统媒体控制',
    text: '接入 Windows 媒体控制：锁屏和 Win+A 快捷设置里显示歌名、UP 主与封面，键盘媒体键直接控制。',
  },
  {
    icon: 'download',
    title: '可选本地缓存',
    text: '默认关闭，首次启动时询问；开启后自动缓存歌单里的歌曲，已缓存的歌可以离线播放，缓存上限可管理。',
  },
  {
    icon: 'shortcut',
    title: '全局快捷键',
    text: '不放窗口到前台也能控制：默认 Ctrl+Alt+P 播放暂停、Ctrl+Alt+←/→ 切歌、Ctrl+Alt+H 显隐窗口，按键可改。',
  },
  {
    icon: 'resume',
    title: '记住上次听到哪',
    text: '音量、播放模式、上次播放的歌曲与位置都会保存，重启后从原位置继续；最近播放保留最近 200 条。',
  },
  {
    icon: 'update',
    title: '后台自动更新',
    text: '新版本在后台静默下载，退出时替换，下次启动就是新版；下载走 gh-proxy 加速，国内网络也能完成。',
  },
]

export const audiences: SiteCopy['audiences'] = [
  { title: '挂着听歌的人', description: '开一整天也不心疼那点内存，关掉窗口就安静待在托盘里。' },
  { title: '老机器 / 迷你主机', description: '不跑浏览器内核，老机器与核显小主机也能长期开着。' },
  { title: '不想装大客户端', description: '一个 exe，删掉就是卸载干净，不留服务、不留后台。' },
  { title: '在意资源占用的人', description: '空闲时 CPU 接近 0%，不靠定时轮询盯着界面。' },
]

export const reasons: SiteCopy['reasons'] = [
  {
    title: '界面不用浏览器画',
    text: '同类桌面播放器常用 Electron 或 Tauri + WebView2，一个播放器要带着整套浏览器运行时。这里的界面由 Slint 原生绘制，音频经 CPAL 直接输出到 Windows 音频设备。',
  },
  {
    title: '播放引擎不跟窗口绑在一起',
    text: '音频引擎有自己的所有者，窗口隐藏、关闭、重新打开都不会重建它，音乐不会因为你点了一下关闭就断。',
  },
  {
    title: '空闲时不空转',
    text: '没有 100 ms 定时轮询：空闲和暂停时后台线程阻塞等命令，只有播放中才按帧推进，窗口隐藏后也会降低刷新频率。',
  },
  {
    title: '只做必要的事',
    text: '不做视频、弹幕、歌词和主题市场，把工程花在「长期挂着听歌」这一件事上：稳定的流式播放、断线续传、长期运行的内存曲线。',
  },
]

export const download: SiteCopy['download'] = {
  mirrorLabel: '下载 {version}（国内加速）',
  officialLabel: 'GitHub 官方地址',
  meta: '{platform} · 单文件 {size}',
  note: '两条线路是同一个文件：加速线路由 {host} 转发 GitHub 上的 exe，内容完全一致，国内直连 GitHub 慢的时候用它。',
  allReleases: '在 GitHub 查看全部版本',
}

export const sections: SiteCopy['sections'] = {
  featuresTitle: '一个小播放器该有的都有',
  featuresLead: '功能只保留挂机听歌真正用得到的那些；没有的功能是主动砍掉，不是还没做完。',
  statsTitle: '实测数字',
  statsLead: '目标不是塞进尽可能多的功能，而是长期挂机时尽量少占内存、少占 CPU、少打扰系统。',
  tourTitle: '产品界面',
  tourLead: '主界面与设置弹窗，都是软件实际运行时的样子；主题跟随系统深浅色自动切换。',
  tourTabsAria: '产品界面截图',
  reasonsTitle: '为什么这么轻',
  reasonsLead: '内存不是靠砍功能省出来的，是靠不背不该背的东西。',
  audienceTitle: '适合谁',
  audienceLead: '如果你只是想让音乐在后台响着，这个播放器就是为那种用法写的。',
  ossTitle: '开源',
  ossIntro: 'bili-music-core 用 Rust 编写、Slint 绘制界面，源码与问题反馈都在',
  ossRepoText: 'GitHub',
  ossMid: '。参考项目是',
  ossReferenceText: 'licpp/BiliMusic-Desktop',
  ossOutro: '，它验证了以 B 站作为音乐来源的完整使用场景。',
  ossStackIntro:
    '主要依赖：Slint（原生界面）、CPAL（音频输出）、Symphonia（AAC 解码）、rusqlite（本地音乐库）、Tokio（网络请求）。遇到问题可以到',
  ossIssuesText: 'Issues',
  ossStackOutro: ' 反馈。',
  downloadTitle: '下载',
  downloadFootnote: '下载后双击 exe 就能跑；歌单与设置保存在本机 ',
  downloadFootnoteLink: '%LOCALAPPDATA%\\bili-music-core',
  downloadFootnoteEnd: '，删掉程序文件不会动你的音乐库。',
}
