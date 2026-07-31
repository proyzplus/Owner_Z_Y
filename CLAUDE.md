# Portal Template — 工作入口

一个通用的个人技术空间站点模板（React + TypeScript + Vite + MDX）。首页、藏宝阁
（交互实验 / 可复用模块画廊）与个人履历三大板块，个人资料集中在单一配置文件。

## 关键位置

- `src/config/site.ts`：**唯一的个人资料入口**（`siteConfig`）——品牌、首页文案、
  履历数据。替换占位内容即可换成新的个人资料。
- `src/content/vault/<slug>/`：藏品内容（`meta.json` + `index.mdx`）。
- `src/demos/`：交互 demo 组件，在 `registry.ts` 中按 `demoKey` 注册。
- `src/content/contentLoader.ts`：藏品加载与首页精选顺序（`FEATURED_ORDER`）。
- `src/pages/` / `src/components/layout/`：页面与站点外壳（导航、页脚、场景切换）。

## 本地命令

```bash
npm install
npm run dev      # 本地开发
npm run build    # 类型检查 + 生产构建
npm run lint     # ESLint
npm run preview  # 预览构建产物
```

## 约定

- 内容与个人资料改动优先走 `src/config/site.ts` 与 `src/content/vault/`，页面组件
  只消费配置、不硬编码个人信息。
- 新增藏品需保证目录名与 `meta.json` 的 `slug` 一致，`status: published` 才会公开；
  含交互演示时 `demoKey` 需与 `registry.ts` 注册项一致。
- 不在页面、文档或日志中写入密钥、真实私密数据或未脱敏截图。
