# 项目说明

bili-music-core 的产品官网，只有一个首页。VitePress + Vue 3，简体中文单语言。

产品事实集中在 `docs/.vitepress/data/`（见下表），组件与页面只取数、不写死数字或文字。

## 常用命令

```powershell
pnpm dev               # 本地预览
pnpm build             # 构建到 docs/.vitepress/dist
pnpm exec tsc --noEmit # 类型检查（strict）
```

没有测试。`pnpm build` 零错误 + `tsc --noEmit` 零错误即视为构建通过；界面改动还要在浏览器里实际看一眼。

## 数据放在哪

| 文件 | 放什么 |
| --- | --- |
| `data/site.ts` | 版本号 `VERSION`、下载直链、镜像前缀、六个实测数字、仓库链接 |
| `data/demo.ts` | 截图路径与真实像素尺寸 |
| `data/release.ts` | 「这次改了什么」的条目（取自产品仓库 `docs/release-notes/`） |
| `data/copy/types.ts` | 文案接口 |
| `data/copy/zh.ts` | 首页全部文字 |
| `data/nav.ts` | nav / 搜索框 / 页脚 / 404 等 VitePress 自己渲染的文字 |

原则：数字、链接、尺寸只在 data 层写一次，组件里不出现硬编码。

## 发版时改哪里

1. `data/site.ts` 的 `VERSION`（当前 `v1.0.0`）——下载按钮文字、官方直链、镜像直链都跟着变
2. 同文件 `ASSET_NAME` 模板（`bili-music-core-${VERSION}-win-x64.exe`）：产品仓库改了资产命名就要同步
3. 体积有变化时：`downloadInfo.packageSize` 与 `stats` 里 `fileSize` 的 `value`
4. `data/release.ts` 的 `releaseChanges`：跟产品仓库 `docs/release-notes/<版本>.md` 对齐
5. 官网域名：`config.mts` 从环境变量读 `SITE_URL`（未设置时不生成 `sitemap.xml`、`og:url` 与 robots 的 sitemap 行），实际值写在 `.github/workflows/deploy.yml`

改完用下面这条验一次，两条都返回 `200` 才算对：

```powershell
$asset = 'https://github.com/bd-dxg/bili-music-core/releases/download/v1.0.0/bili-music-core-v1.0.0-win-x64.exe'
curl.exe -sIL -o NUL -w "%{http_code}`n" $asset
curl.exe -sIL -o NUL -w "%{http_code}`n" "https://v4.gh-proxy.org/$asset"
```

## 部署

- 推 `main` → Actions「部署官网」→ `pnpm install` + `tsc --noEmit` + `pnpm build` → scp `docs/.vitepress/dist/` 到 `TARGET`
- 站点域名 `https://music.bddxg.top`，服务器目录 `/opt/1panel/www/sites/music.bddxg.top/index`
- 需要的 secrets（与 airsnip-site 同机，可复用同一套）：`PRIVATE_KEY`、`REMOTE_TXHOST`、`REMOTE_PORT`
- 手动重跑：Actions 页面 Run workflow（`workflow_dispatch`）
- 回滚：revert 对应 commit 再推，CI 会用旧产物覆盖

## 约定

- 只做浅色主题（`appearance: false`），不写深色相关样式；不做多语言。
- 动效只动 `transform` / `opacity`；`prefers-reduced-motion: reduce` 下全部关闭，`Reveal` 直接显示、`CountUp` 直接给终值。
- 无 JS 时内容完整可见：SSR 输出的 HTML 里 `Reveal` 默认就是 `shown`。
- 截图来自产品仓库 `assets/screenshots/`，**不裁剪、不改内容、不生成假截图**；`<img>` 必须带真实 `width` / `height`。
- 文案红线：只写产品仓库 README / prd / docs 验证记录里查得到的事实；不编造用户数、下载量、评价；不点名对比竞品；「实测」不写成保证；不展示产品已知限制。
- 不引入 UI 框架、动画库、统计脚本、网络字体。
- commit 标题 `<emoji> <中文短语>`：🎉 初始化、✨ 新增、🐛 修复、♻️ 重构、🔧 配置、📝 文档。正文写清为什么改、影响哪几处。
- 不提交 `node_modules/`、`docs/.vitepress/dist|cache/`、`*.log`（`.gitignore` 已配）。

## TODO

- `music.bddxg.top` 的 DNS 解析与 1Panel 站点需要在服务器上先建好，否则首次部署会失败
