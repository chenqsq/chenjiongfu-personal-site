# 陈炯甫个人网站

用于承载陈炯甫的个人作品、求职简历与个人介绍的多页网站骨架。当前阶段重点是把工程结构、复杂动画架构、GitHub Pages 部署链路和需求文档先搭好，后续再接 Figma 视觉稿与真实内容。

## 技术栈

- `Vite`
- `Vue 3`
- `TypeScript`
- `Vue Router`
- `UnoCSS`
- `GSAP + ScrollTrigger`
- `GitHub Pages`

## 本地开发

```bash
npm install
npm run dev
```

## 构建预览

```bash
npm run build
npm run preview
```

## 一键发布到 GitHub Pages

```bash
npm run deploy:gh-pages
```

这条命令会先构建，再把 `dist/` 自动发布到 `gh-pages` 分支。当前仓库已经切到分支发布模式，所以不依赖 GitHub Actions。

## 关键说明

- 站点发布路径按 GitHub Pages 项目仓处理：`/chenjiongfu-personal-site/`
- 构建时会自动生成 `404.html`，用于项目仓路由刷新回退
- 产品与技术要求见 [docs/需求文档.md](./docs/需求文档.md)
