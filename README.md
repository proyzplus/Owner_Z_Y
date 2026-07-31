# Personal Portal Template

一个通用的个人技术空间站点模板，用 React、TypeScript、Vite 和 MDX 构建。
包含首页、藏宝阁（交互实验与可复用模块画廊）与个人履历三大板块。所有个人资料
集中在一处配置文件，替换后即可作为你自己的站点。

## 快速开始

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## 填写你的资料

`src/config/site.ts` 是唯一的资料入口。`siteConfig` 里集中了品牌字样、首页文案与
完整履历数据（技能、工作经历、代表项目、教育经历），当前为占位示例，替换为你自己的
内容即可，页面组件会自动读取。

## Routes

| 路径 | 内容 |
| --- | --- |
| `/` | 首页与精选、最近更新内容 |
| `/vault` | 藏宝阁，可按藏品类型筛选 |
| `/vault/:slug` | 藏品详情、技术文章或交互演示 |
| `/resume` | 个人履历与打印版简历 |
| `/projects/:id` | 旧项目链接兼容入口，映射见 `src/pages/LegacyProjectRedirect.tsx` |

## Gallery & Paper

站点使用两套互补的内容场景：

- **Gallery** 用深色画廊承载首页、藏宝阁与交互实验，强调探索与作品预览。
- **Paper** 用浅色纸张承载技术备忘和个人履历，强调连续阅读与打印体验。

`SiteShell` 会根据当前路由和藏品类型自动选择场景，页面共用同一套站点导航与页脚。

## Content Authoring

每件藏品位于 `src/content/vault/<slug>/`，由两个文件组成：

- `meta.json`：标题、摘要、类型、标签、时间、发布状态、封面和可选资源链接；
- `index.mdx`：详情正文，可使用 Markdown 与已支持的 MDX 内容。

目录名必须与 `meta.json` 的 `slug` 一致，中文标题和摘要为必填项。将 `status`
设为 `published` 后内容才会进入公开列表；`featured` 控制是否进入首页精选（首页精选
顺序在 `src/content/contentLoader.ts` 的 `FEATURED_ORDER` 中调整）。封面资源放在
`public/covers/`，并在 `cover` 中使用以 `/covers/` 开头的公开路径。

如需嵌入交互演示，还需在 `src/demos/registry.ts` 注册组件，并让 `demoKey`
与 `meta.json` 中的值一致。模板内已附带若干可直接复用的 Canvas / 交互 demo 作为示例。
