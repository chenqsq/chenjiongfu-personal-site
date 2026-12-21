# 陈炯甫个人网站 · AI-Native 全栈工程师作品集与在线简历

线上地址：https://chenqsq.github.io/chenjiongfu-personal-site/

面向广州 / 深圳技术面试官与招聘方的旗舰级个人作品集与结构化简历站，集中呈现 **氪量电商**、**荔泉鲜生**、**AI-Native 研发协作底座** 与 **星月平安夜** 的真实生产系统、2x 高清实景画廊、脱敏架构拓扑与官方荣誉认证，并内置全站可唤起（`⌘K`）的 **AI 工程分身 & JD 岗位匹配诊断台**。

## 技术栈

- **框架**：React 19 + TypeScript 5.8 + Vite 6
- **路由**：React Router v7（全路由 `React.lazy` 按需分包 + GitHub Pages SPA 回退）
- **样式**：Tailwind CSS v4（Obsidian Precision Gallery 深岩曜石画廊 + `@media print` 瑞士纸本 A4 打印简历）
- **动效**：Motion (`motion/react`) + GSAP ScrollTrigger（统一 GPU 合成动效层 + `prefers-reduced-motion` 自动降级）
- **AI 能力**：零 Key 离线结构化流式推理引擎 + JD 岗位匹配诊断器 + 可选 BYOK OpenAI-Compatible SSE 接口（仅存 `sessionStorage`）
- **部署**：GitHub Pages（`gh-pages` 分支发布 + GitHub Actions）

## 本地开发（支持 Docker）

```bash
npm install
npm run dev
```

## 类型检查与生产构建

```bash
npm run check
npm run build
npm run preview
```

## 一键发布到 GitHub Pages

```bash
npm run deploy:gh-pages
```

构建产物默认适配项目仓路径 `/chenjiongfu-personal-site/`，自动生成支持深层子路由刷新的 `404.html` 与 `.nojekyll`。
