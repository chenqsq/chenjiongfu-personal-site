export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'creative'

export type LiveDemoLink = {
  label: string
  shortLabel: string
  url: string
  envType: 'production' | 'tunnel' | 'pages'
  envLabel: string
  device: 'desktop' | 'mobile'
}

export type GalleryItem = {
  id: string
  title: string
  caption: string
  src: string
  device: 'desktop' | 'mobile'
  framed?: boolean
  domain?: string
}

export type ArchNode = {
  id: string
  layer: string
  title: string
  tech: string
  detail: string
}

export type ProjectCase = {
  slug: string
  index: string
  name: string
  enName: string
  subtitle: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  period: string
  organization: string
  role: string
  summary: string
  challenge: string
  solution: string
  aiIntegration: string
  metrics: { value: string; label: string }[]
  deliverables: string[]
  architectureDecisions: { title: string; detail: string }[]
  archDiagramKey: 'keliang' | 'lqxs' | 'ai-core' | 'silent-night'
  stack: string[]
  liveDemos: LiveDemoLink[]
  repoUrl?: string
  heroDesktopSrc?: string
  heroMobileSrc?: string
  gallery: GalleryItem[]
  aiPrompts: string[]
}

export type ArchitectureLayer = {
  id: string
  index: string
  name: string
  enLabel: string
  tagline: string
  stack: string[]
  evidence: {
    project: string
    slug: string
    detail: string
  }[]
  engineeringPrinciple: string
}

export type AiWorkflowStep = {
  index: string
  title: string
  enTitle: string
  summary: string
  concreteArtifact: string
  metrics: string
}

export type ExperienceItem = {
  period: string
  title: string
  company: string
  location: string
  type: string
  summary: string
  highlights: string[]
  honorBadge?: string
}

export type SkillGroup = {
  id: string
  label: string
  enLabel: string
  proficiency: string
  items: string[]
  note: string
}

export type ContactChannel = {
  id: string
  label: string
  enLabel: string
  value: string
  href?: string
  copyable?: boolean
  hint: string
}

export const profile = {
  name: '陈炯甫',
  enName: 'CHEN JIONGFU',
  title: 'AI-Native 全栈工程师',
  shortRole: 'Full-Stack · AI Engineering · Product Craft',
  location: '广州 / 深圳',
  targetRoles: ['AI 应用全栈工程师', '全栈开发工程师', '高级前端开发工程师'],
  availability: '开放广州 / 深圳全栈与 AI 应用工程机会',
  email: '3532759780@qq.com',
  wechat: 'mskdftj',
  githubUrl: 'https://github.com/chenqsq',
  githubHandle: 'chenqsq',
  headline: '以 AI 重塑全栈交付，用工程质感定义产品体验。',
  summary:
    '具备企业级多子仓全栈研发、低内存生产运维与 AI Agent 工程化协作实战能力。独立驾驭 Java 21 / Spring Boot 3.5、Python FastAPI、React 19 / Next.js 16、Vue 3 与 UniApp 多端交付，沉淀 8 套生产级领域 AI Skills，在广州氪量数据科技有限公司订单与退货核心链路交付中获评「2027年度优秀实习生」。',
  education: {
    school: '广州南洋理工职业学院',
    major: '计算机应用技术',
    degree: '专科',
    period: '2024 — 2027（2027 届）',
    note: '在校期间即深度投入真实商业生产系统研发与校企合作项目，坚持源码级工程标准与全链路上线验证。',
  },
  heroMetrics: [
    { value: '04', unit: 'LIVE', label: '公网可验线上系统', sub: '氪量生产双端 · 荔泉实时双端' },
    { value: '84', unit: 'FEAT', label: '企业级电商闭环功能', sub: '多规格 SKU 至履约退货全链' },
    { value: '08', unit: 'SKILLS', label: '生产落地 AI 工程技能', sub: '多 Agent 路由与自动化门禁' },
    { value: '2027', unit: 'HONOR', label: '氪量官方优秀实习生', sub: '订单与退货核心链路表彰' },
  ],
}

export const honorCertificate = {
  title: '2027年度优秀实习生',
  enTitle: 'CERTIFICATE OF HONOR',
  issuer: '广州氪量数据科技有限公司',
  date: '2027 年 1 月',
  recipient: '陈炯甫',
  quote:
    '快速理解业务需求并高质量完成任务；在订单流程与退货处理等核心环节中责任心强、协作良好，为项目按期推进作出积极贡献，获团队一致认可。',
  imageSrc: 'assets/honor/keliang-intern-2027.webp',
  verifiedPoints: [
    '订单履约与退货退款核心状态机落地，严守实付校验与状态前置边界',
    '跨 React 新中台、Vue 装修微岛、UniApp C 端与 Spring Boot 后端高效联调',
    '形成双机低内存生产运维文档与自动化发布回滚 SOP，保障按期稳定上线',
  ],
}

export const projects: ProjectCase[] = [
  {
    slug: 'keliang-shop',
    index: '01',
    name: '氪量电商',
    enName: 'KELIANG COMMERCE SUITE',
    subtitle: '企业电商一体化多端解决方案 · 84 项核心功能生产落地',
    category: 'fullstack',
    categoryLabel: '生产全栈电商',
    period: '2026 — 2027',
    organization: '广州氪量数据科技有限公司',
    role: '全栈研发 / 订单与退货核心链路 / 中台迁移与生产发布',
    summary:
      '面向品牌直营与实体门店线上化的企业级电商一体化平台。采用 4 子仓 Git Submodule 聚合架构，打通消费者商城（H5 / 微信小程序）、可视化页面装修器、Next.js 16 运营中台与 Java 21 单体后端，完整交付 6 大核心模块共计 84 个企业级功能点，并已正式部署至双机低内存生产环境。',
    challenge:
      '原有 Vue 3 后台历史包袱重、交互效率偏低，但可视化商城装修器与表单构建器耦合极深，直接全盘重写周期风险高；同时生产服务器预算受限于低内存双机配置（应用机 4C 3.6GB + 数据机 2C 1.7GB），需要兼顾多端高并发图片读取、HTTPS 自动续签与零停机版本回退。',
    solution:
      '采用「React 主壳 + Vue 编辑器微岛」渐进式选择性替代策略：Next.js 16 + React 19 + HeroUI V3 接管登录、租户、权限、商品与交易订单主流程，仅将装修器与表单构建器保留为轻量 Vue 微岛独立托管；后端基于 Spring Boot 3.5 严控订单、运费模板、门店自提核销与仅退款/退货退款状态机；生产层设计应用与数据物理分离拓扑，由 OpenResty 内核 sendfile 直出本地存储图片并配合 CI/CD 原子化发布包与 .prev 秒级回滚。',
    aiIntegration:
      '在 4 子仓跨端迭代中制定项目级 AGENTS.md 工程红线，规范“业务数据走中台接口、禁止 Mock 替代落盘、多端 390px / 1280px 实景看图验收”，利用 AI 辅助完成 Next.js 中台复杂表单迁移、字典缓存死锁排查与 22 页《企业电商一体化解决方案及产品功能手册》结构化沉淀。',
    metrics: [
      { value: '84', label: '企业级产品功能点' },
      { value: '4 仓', label: '前后端与多端聚合' },
      { value: '2 端', label: '公网 HTTPS 生产在线' },
      { value: '30 天', label: 'OpenResty 静态强缓存' },
    ],
    deliverables: [
      '深度负责订单流程与退货退款核心环节：严格实现未付款禁售后、未发货禁退货退款、退款额不可超实付金额校验、退货物流回填与退款单状态追踪，获公司「2027年度优秀实习生」正式表彰。',
      '主导/参与 Next.js 16 + React 19 + HeroUI V3 运营中台主流程修复与体验重构，解决字典缓存失败锁死、快递公司新增阻断、商品多规格与订单表单交互问题。',
      '完成 C 端 UniApp（H5 / 小程序）界面视觉焕新、品牌海报与二维码分享生成、桌面宽屏广告魔方防裁切及分享跳转底部导航栏修复。',
      '沉淀《双机低内存生产环境部署与运维手册》与 GitHub Actions 原子化部署流水线 deploy-prod，覆盖 MySQL/Redis 低内存参数调优、Certbot 自动续签、每日冷备与失败自动回滚。',
    ],
    architectureDecisions: [
      {
        title: '选择性渐进迁移：Next.js 16 主壳 + Vue 装修微岛',
        detail:
          '拒绝高风险“一刀切重写”。React 19 承接 90% 高频运营业务页（登录/权限/商品/营销/订单），重度历史耦合的可视化装修器隔离为独立微岛静态站点，实现业务零中断与现代前端演进双赢。',
      },
      {
        title: '低内存双机物理隔离 + 内核 sendfile 图片直出',
        detail:
          '应用机与数据机解耦，MySQL/Redis 按容器内存限额精细调优（Buffer Pool 384M + 每日压缩冷备）；OpenResty 只读挂载存储目录通过 sendfile 绕开 Java 堆内存直接输出商品图并施加 30 天强缓存。',
      },
      {
        title: 'CI/CD 本地/云端零编译 + .prev 原子化秒级回滚',
        detail:
          '构建全部在流水线完成，生产服务器仅解压校验产物清单（current-manifest.json），同步保留 JAR / standalone.prev / index.prev 上一版本快照，异常时一键原子切回。',
      },
    ],
    archDiagramKey: 'keliang',
    stack: [
      'Java 21',
      'Spring Boot 3.5',
      'Next.js 16',
      'React 19',
      'HeroUI V3',
      'Vue 3',
      'UniApp',
      'MySQL 8',
      'Redis 7',
      'OpenResty',
      'Docker',
      'GitHub Actions',
    ],
    liveDemos: [
      {
        label: '访问生产企业中台',
        shortLabel: '生产中台',
        url: 'https://shop-next.admin.keliangtec.com.cn/',
        envType: 'production',
        envLabel: '生产线上 · HTTPS 200',
        device: 'desktop',
      },
      {
        label: '访问生产商城 C 端',
        shortLabel: '商城 C 端',
        url: 'https://shop-next.keliangtec.com.cn/',
        envType: 'production',
        envLabel: '生产线上 · HTTPS 200',
        device: 'mobile',
      },
    ],
    heroDesktopSrc: 'assets/keliang/diy-editor.webp',
    heroMobileSrc: 'assets/keliang/c-home.webp',
    gallery: [
      {
        id: 'kl-diy',
        title: '可视化商城装修编辑器（Vue 微岛）',
        caption: '运营人员拖拽编排轮播主图、宫格导航、专题模块并实时预览 C 端效果，与主中台解耦部署。',
        src: 'assets/keliang/diy-editor.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-product',
        title: 'Next.js 16 + HeroUI V3 商品详情中台',
        caption: '全新 React 19 管理中台，涵盖基础信息、多规格 SKU、配送方式与运费模板关联配置。',
        src: 'assets/keliang/admin-product.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-order',
        title: '交易与售后订单治理中心',
        caption: '支持按订单状态、支付渠道、来源与配送方式组合聚合检索，串联快递发货、门店自提核销与退货退款闭环。',
        src: 'assets/keliang/admin-order.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-c-home',
        title: '氪量商城 C 端首页（UniApp H5 / 小程序）',
        caption: '品牌首页直出推荐、多品类视觉导航与精选商品流，兼顾移动端顺滑交互与桌面端自适应居中。',
        src: 'assets/keliang/c-home.webp',
        device: 'mobile',
        framed: true,
        domain: 'shop-next.keliangtec.com.cn',
      },
      {
        id: 'kl-c-cat',
        title: '多规格分类选购体验',
        caption: '二级类目快速切换、收藏状态同步、单/多规格快速加购与满减优惠门槛即时核算。',
        src: 'assets/keliang/c-category.webp',
        device: 'mobile',
        framed: true,
        domain: 'shop-next.keliangtec.com.cn',
      },
    ],
    aiPrompts: [
      '陈炯甫在氪量电商的订单与退货链路具体解决了什么难点？',
      '为什么氪量电商选择 Next.js 16 主壳 + Vue 装修微岛的混合架构？',
      '请拆解氪量电商的双机低内存生产拓扑与回滚机制。',
    ],
  },
  {
    slug: 'lqxs-platform',
    index: '02',
    name: '荔泉鲜生',
    enName: 'LQXS FRESH COMMERCE & AI OPS',
    subtitle: '全链路生鲜电商平台 · 5 子仓现代架构与 8 套 AI 工程 Skills 标杆',
    category: 'fullstack',
    categoryLabel: '全栈 + AI 工程化',
    period: '2026 — 至今',
    organization: '核心全栈主导项目（从化助农生鲜电商）',
    role: '全栈架构师 / AI 工程体系设计者 / DevOps 编排',
    summary:
      '覆盖 A 端（平台管理）→ B 端（商家经营工作台）→ C 端（顾客小程序 / H5）的全链路助农生鲜电商系统。主仓聚合 5 个独立子模块，在保持现网 Vue 3 与旧小程序稳定运行的同时，并行演进 React 新经营工作台（配 Storybook 组件库）与 UniApp Next 新一代小程序，并率先沉淀出一套可复制的 AI-Native 多 Agent 研发治理体系。',
    challenge:
      '多端 5 子仓并行开发极易出现“接口文档与源码脱节、前端构建循环依赖白屏、跨环境依赖冲突、AI 编码失控破坏线上基线”等问题；此外在无独立高配测试云主机阶段，需要零成本向甲方提供稳定高速的 HTTPS 公网实景验收通道。',
    solution:
      '构建“源码唯一真理 + 自动化工程门禁 + 全容器化交付”三位一体底座：后端 Spring Boot 3.5.9 集成 Flyway 11.7 增量迁移与 ApiDocCompletenessTest 强制校验 OpenAPI/Knife4j 注解完整度；React 经营工作台建立生产拆包零循环门禁与 ErrorBoundary；全栈研发环境仅需 Docker Desktop 一键启动（Compose Watch 热更新 + 国内换源 + 链路追踪），并通过 Cloudflare Tunnel（HTTP/2 + IPv4 避开 UDP 限速）+ 静态镜像边缘预热实现零服务器成本公网演示。',
    aiIntegration:
      '本项目是 AI-Native 全栈研发范式的完整落地样本：在 .agents/skills/ 下设计了 8 套按需加载的领域技能包（后端 Java/SQL、React 工作台、Vue/小程序、UniApp Next、Docker 编排、UI 设计规范与交付工作流），配合 AGENTS.md 强约束与 .githooks/pre-push 防直推保护，实现“多 Agent 并行隔离开发 → 独立 Diff 审查 → 多规格多状态矩阵真人闭环交验 → 视觉截图核查”的工业化 AI 交付流。',
    metrics: [
      { value: '5 子仓', label: 'A/B/C 全端并行架构' },
      { value: '27+ PR', label: '全链路规范化合并记录' },
      { value: '8 套', label: '领域 AI Skills 工程包' },
      { value: '0 成本', label: 'Cloudflare Tunnel 公网演示' },
    ],
    deliverables: [
      '后端全链路工程落地：新增工作台实时经营概览聚合接口、完成公网 IPv6 客户端 IP 字段全模块 Flyway 扩容至 varchar(64)、建立 OpenAPI 文档完整性自动测试门禁。',
      'React 新经营工作台深度建设：集成 shadcn/ui + Tailwind + Motion + ECharts 6 趋势图（修复 outerBoundsMode 坐标裁切），接入实时经营数据与待办直达，沉淀「React 生产拆包零循环门禁与防白屏」复盘。',
      'UniApp Next 新一代顾客端重构：基于 Vue 3 CLI + TypeScript + Vite 5 + Wot UI + UnoCSS，实现全分包架构、H5 桌面端锁定 430px 手机画幅居中防跑偏与 B 端同款滑动胶囊登录交互。',
      '全容器化与公网演示体系：支持 macOS / Windows 一键启停与重建、国内源秒切、Cloudflare Tunnel HTTP/2 + IPv4 加密穿透与演示前 5 秒边缘资源预热脚本。',
    ],
    architectureDecisions: [
      {
        title: 'AI Skills 按需领域路由（防止上下文污染）',
        detail:
          '将 8 类复杂工程规范拆分为独立领域 Skill，任务执行时仅加载必需的 1–3 个技能（如改后端只加载 lqxs-backend-dev），并强制执行“源码优先于文档、禁止谎报验证、多规格状态矩阵真写闭环”。',
      },
      {
        title: 'React 生产拆包零循环门禁与双端防白屏策略',
        detail:
          '针对 Vite + Rollup 复杂依赖易产生的循环 Chunk 白屏隐患，在构建阶段固化零循环检测与 ErrorBoundary 兜底；公网演示统一穿透静态 Nginx 生产镜像而非 Vite Dev Server，首屏体积 Gzip/Brotli 压缩 60%–70%。',
      },
      {
        title: 'Flyway 双轨迁移 + Pre-push 多仓防误推护栏',
        detail:
          '开发环境走增量迁移、生产走基线与 prod/ 迁移严格隔离；全仓 6 个仓库统一安装 pre-push 钩子禁止直推主分支与镜像仓，每一步保持小步中文 Conventional Commit 与 PR 审查留痕。',
      },
    ],
    archDiagramKey: 'lqxs',
    stack: [
      'Java 21',
      'Spring Boot 3.5.9',
      'Flyway 11.7',
      'React',
      'TypeScript',
      'shadcn/ui',
      'ECharts 6',
      'Storybook',
      'UniApp Next',
      'Docker Compose',
      'Cloudflare Tunnel',
      'AI Agent Skills',
    ],
    liveDemos: [
      {
        label: '体验 React 经营工作台',
        shortLabel: 'React 工作台',
        url: 'https://react.chenqsq.dpdns.org/',
        envType: 'tunnel',
        envLabel: 'Tunnel 实时演示 · HTTPS 200',
        device: 'desktop',
      },
      {
        label: '体验新一代顾客端 H5',
        shortLabel: '顾客端 H5',
        url: 'https://h5.chenqsq.dpdns.org/',
        envType: 'tunnel',
        envLabel: 'Tunnel 实时演示 · HTTPS 200',
        device: 'mobile',
      },
    ],
    heroDesktopSrc: 'assets/lqxs/admin-shell.webp',
    heroMobileSrc: 'assets/lqxs/h5-home.webp',
    gallery: [
      {
        id: 'lqxs-shell',
        title: 'React 新一代经营工作台 · 主工作台框架',
        caption: '全新品牌视觉与全局 ⌘K 快捷搜索、常用业务入口、核心交易指标卡与待办流转总览，基于 React + shadcn/ui + Tailwind + Motion 打造。',
        src: 'assets/lqxs/admin-shell.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-overview',
        title: '商城运营总览与会员转化漏斗面板',
        caption: '覆盖今日销售额、访问量、支付订单、8 宫格业务直达、实时运营待办、近 7 天会员成交转化漏斗与终端分布统计。',
        src: 'assets/lqxs/admin-overview.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-login',
        title: '荔泉鲜生经营工作台品牌登录视界',
        caption: '从化鲜荔视觉语言与圆角分段滑动胶囊切换（账密 / 短信双模登录），集成安全拼图校验协议。',
        src: 'assets/lqxs/admin-login.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-h5-home',
        title: 'UniApp Next 顾客商城首页',
        caption: '广州从化产地直发品牌视觉、8 宫格功能入口、新客领券与双列鲜果瀑布流，桌面浏览自动锁定 430px 手机画幅。',
        src: 'assets/lqxs/h5-home.webp',
        device: 'mobile',
        domain: 'h5.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-h5-detail',
        title: '鲜果商品详情与领券下单闭环',
        caption: '高清大图轮播、产地溯源保障标签、优惠券与多规格联动选择、官方自营旗舰店入口与立即购买。',
        src: 'assets/lqxs/h5-detail.webp',
        device: 'mobile',
        domain: 'h5.chenqsq.dpdns.org',
      },
    ],
    aiPrompts: [
      '荔泉鲜生的 8 套 AI Skills 工程体系具体如何提效并保证代码质量？',
      '请详细介绍 React 生产拆包零循环门禁和 Cloudflare Tunnel 性能优化细节。',
      '荔泉鲜生在后端 Spring Boot 3.5.9 与接口文档门禁上做了哪些实践？',
    ],
  },
  {
    slug: 'ai-engineering',
    index: '03',
    name: 'AI-Native 研发底座 & AI 学习平台',
    enName: 'AI AGENT WORKFLOW & FASTAPI PLATFORM',
    subtitle: '多 Agent 协作规范体系 × Python FastAPI 全栈 AI 应用架构',
    category: 'ai',
    categoryLabel: 'AI 工程与全栈',
    period: '2026',
    organization: 'AI 工程化实践 & 竞赛全栈项目',
    role: 'AI 工作流架构师 / Python FastAPI 后端与独立前端开发',
    summary:
      '系统整合我在 AI Engineering 方向的两条核心战线：一是面向真实研发团队的「AI-Native 协作治理底座（ai-team-core + 领域 Skills 规范）」，解决多 Agent 协作中的上下文漂移、写集冲突与质量不可控；二是竞赛级「AI 学习平台」全栈工程，基于 Python 3.12 + FastAPI + PostgreSQL + Alembic 搭建六大业务路由与独立产品前端。',
    challenge:
      '传统“把需求直接扔给大模型”的方式在真实多仓企业项目中极易出现幻觉改错库、跳过测试、重复造轮子与多人协作冲突；同时在 AI 应用后端建设中，需要将知识摄取、学情诊断、知识库检索与系统运维清晰解耦，避免业务逻辑和模型调用耦合失控。',
    solution:
      '在工程治理层建立三层入口（管理者任务派发 → 架构全景与知识桥接 → 运维 Runbook 恢复），固化 Worktree 并行隔离、非实现者只读 Diff 审查与验证分级交付标准；在 AI 学习平台应用层采用 Python 3.12 + FastAPI 异步框架，规划 startup / diagnostics / learning / ingestion / knowledge / ops 六组清晰路由壳、统一响应包络、全局异常处理与 Alembic 数据库版本迁移。',
    aiIntegration:
      '不仅能把 LLM / Agent 能力做成面向终端用户的 AI 产品（如本作品集内置的 AI 工程分身与 JD 匹配诊断台、AI 学习平台知识摄取与诊断链路），更擅长把 AI 深度嵌入 SDLC 研发全生命周期，实现个人单兵具备小团队级的多端全栈产出密度。',
    metrics: [
      { value: '6 组', label: 'FastAPI 核心业务路由' },
      { value: '3 层', label: 'AI 团队知识与协作入口' },
      { value: '100%', label: '契约驱动与迁移可回溯' },
      { value: '双栈', label: 'Java + Python 后端覆盖' },
    ],
    deliverables: [
      '搭建 ai-team-core 多 Agent 团队规范仓库，分层设计老板/架构师/运维三类视角文档与故障恢复 Runbook。',
      '构建 AI 学习平台 FastAPI 后端骨架（Python 3.12 + PostgreSQL + Alembic）与独立产品前端，打通知识摄取、诊断、学习与运维六大接口契约。',
      '将这套 AI 工程思维直接落地于本个人站：打造纯静态零 Key 泄露风险的混合 AI 面试官引擎与实时 JD 岗位匹配诊断台。',
    ],
    architectureDecisions: [
      {
        title: '后端双语栈：Java 稳企业交易 × Python 敏捷承接 AI',
        detail:
          '重事务强一致性的电商中台选用 Java 21 + Spring Boot 3.5；知识摄取、学情诊断与 AI 编排服务选用 Python 3.12 + FastAPI + PostgreSQL，依据场景选择最合适的工程武器。',
      },
      {
        title: 'AI 协作零信任验收：子代理产出仅视为候选',
        detail:
          '明确写集归属与分支隔离，任何 AI 生成代码必须经过实际编译、接口契约比对、边界态实测与独立审查，从制度上杜绝“纸面通过”。',
      },
    ],
    archDiagramKey: 'ai-core',
    stack: [
      'Python 3.12',
      'FastAPI',
      'PostgreSQL',
      'Alembic',
      'Docker Compose',
      'AI Agent Skills',
      'Multi-Agent Workflow',
      'Prompt Engineering',
      'React / TypeScript',
    ],
    liveDemos: [],
    repoUrl: 'https://github.com/chenqsq',
    gallery: [],
    aiPrompts: [
      '陈炯甫是如何把 AI Agent 从“聊天玩具”做成企业级研发生产力的？',
      '他在 Python FastAPI 与 AI 应用架构上具备哪些实战基础？',
    ],
  },
  {
    slug: 'silent-night',
    index: '04',
    name: '星月平安夜',
    enName: 'SILENT NIGHT INTERACTIVE POSTCARD',
    subtitle: '高审美冬夜互动明信片 · 极光雪景、八音盒音效与星愿微交互',
    category: 'creative',
    categoryLabel: '创意视觉与交互',
    period: '2026 年 12 月',
    organization: '个人创意前端作品',
    role: '创意设计 / 交互动效 / 音效编排 / 独立发布',
    summary:
      '一张会下雪的沉浸式冬夜互动圣诞明信片。以极光夜空、雪山林线、流光粒子圣诞树与猫咪/雪人角色构筑温暖叙事，支持轻点伙伴互动打招呼、点击满月触发流星雨、拖拽旋转粒子圣诞树、切换八音盒曲目与许下星愿，已发布至 GitHub Pages 公网供访客即开即玩。',
    challenge:
      '要在单个轻量化静态网页内同时兼顾电影级冬夜光影氛围、60fps 粒子雪花与旋转圣诞树渲染、Web Audio 八音盒切歌交互以及桌面与移动端的丝滑触控反馈。',
    solution:
      '通过精调分层视景、可控密度 Canvas 粒子系统、玻璃拟态底部交互坞（Music / Moon / Wish / Snow / Snapshot）与细腻物理缓动，实现打开即沉浸的高质感交互作品，零后端依赖极速秒开。',
    aiIntegration:
      '结合 AI 辅助完成视觉分镜迭代、微交互细节打磨与多终端适配校验，在极短周期内把感性创意打磨至高完成度公网成品。',
    metrics: [
      { value: '60fps', label: '丝滑雪景与粒子树渲染' },
      { value: '5 组', label: '沉浸场景互动控制坞' },
      { value: '公网', label: 'GitHub Pages 零延迟直达' },
      { value: '100%', label: '原创交互审美掌控力' },
    ],
    deliverables: [
      '完整的冬夜极光雪景互动场景与多角色响应动效，验证高水准 C 端视觉审美与前端细节打磨能力。',
      '支持一键切换音乐、召唤流星雨、旋转粒子圣诞树与留存互动画面，直接作为线上可玩作品向面试官展示。',
    ],
    architectureDecisions: [
      {
        title: '视觉克制与情绪价值并重',
        detail:
          '底部交互控件收束为极简半透明悬浮坞，把 92% 视口留给星月极光与雪地主角，证明开发者不仅能写硬核企业后台，同样懂得“留白、光影与情感共鸣”。',
      },
    ],
    archDiagramKey: 'silent-night',
    stack: ['HTML5 Canvas', 'Web Audio', 'Modern CSS', 'Interactive Motion', 'GitHub Pages'],
    liveDemos: [
      {
        label: '在线体验星月平安夜',
        shortLabel: '公网体验',
        url: 'https://chenqsq.github.io/silent-night/',
        envType: 'pages',
        envLabel: 'GitHub Pages · 在线可玩',
        device: 'desktop',
      },
    ],
    repoUrl: 'https://github.com/chenqsq/silent-night',
    heroDesktopSrc: 'assets/silent-night/preview.webp',
    gallery: [
      {
        id: 'sn-main',
        title: '星月平安夜 · 极光雪景主舞台',
        caption: '满月极光、粒子光点圣诞树、角色微动画与极简玻璃控制坞，支持点击月亮召唤流星雨与切歌。',
        src: 'assets/silent-night/preview.webp',
        device: 'desktop',
        domain: 'chenqsq.github.io/silent-night',
      },
    ],
    aiPrompts: ['星月平安夜这个作品体现了陈炯甫哪些前端审美与交互细节能力？'],
  },
]

export const architectureLayers: ArchitectureLayer[] = [
  {
    id: 'ai-layer',
    index: 'L1',
    name: 'AI Engineering & Agent 协作层',
    enLabel: 'AI-NATIVE ENGINEERING',
    tagline: '把 AI 从零散问答升级为“可路由、可审查、可验收”的团队级研发基础设施。',
    stack: ['Domain Skills (8套)', 'AGENTS.md 契约红线', 'Multi-Agent 并行', 'Prompt / RAG 架构', 'JD 匹配推理引擎'],
    evidence: [
      {
        project: '荔泉鲜生 (.agents/skills/)',
        slug: 'lqxs-platform',
        detail: '将后端、React、小程序、Docker、视觉审查拆为 8 套按需加载 Skill，消除上下文污染，落地多规格多状态矩阵真实验收。',
      },
      {
        project: 'ai-team-core & 本作品集 AI 分身',
        slug: 'ai-engineering',
        detail: '建立多 Agent 写集隔离与独立审查制度，并在纯静态网站实现流式 AI 面试官与 JD 匹配诊断。',
      },
    ],
    engineeringPrinciple: 'AI 产出默认视为候选代码，必须通过契约校验、真实构建与人类闭环实测才能交付。',
  },
  {
    id: 'frontend-layer',
    index: 'L2',
    name: '多端交互与现代前端层',
    enLabel: 'MULTI-PLATFORM UI & MOTION',
    tagline: '同时驾驭 React 19、Next.js 16、Vue 3 与 UniApp 多端工程，兼具中台效率与高审美体验。',
    stack: ['React 19', 'Next.js 16', 'TypeScript', 'Vue 3', 'UniApp / 微信小程序', 'Tailwind CSS v4', 'Motion / GSAP', 'Storybook / ECharts 6'],
    evidence: [
      {
        project: '氪量电商（渐进式平替架构）',
        slug: 'keliang-shop',
        detail: 'Next.js 16 + HeroUI V3 接管运营主流程，Vue 装修微岛独立解耦；UniApp C 端完成视觉焕新与海报二维码分享。',
      },
      {
        project: '荔泉鲜生 & 星月平安夜',
        slug: 'lqxs-platform',
        detail: '沉淀 React 生产拆包零循环门禁、Storybook 独立组件库与 UniApp Next 430px 桌面手机画幅防跑偏。',
      },
    ],
    engineeringPrinciple: '先立信息架构与视觉秩序，动效坚持 GPU 合成与克制阻尼，杜绝炫技卡顿与视觉噪音。',
  },
  {
    id: 'backend-layer',
    index: 'L3',
    name: '企业级服务端与双语引擎层',
    enLabel: 'JAVA 21 & PYTHON FASTAPI',
    tagline: 'Java 21 扛起强一致性电商核心交易，Python FastAPI 敏捷承接 AI 应用与知识处理。',
    stack: ['Java 21', 'Spring Boot 3.5', 'MyBatis-Plus', 'OpenAPI / Knife4j', 'Python 3.12', 'FastAPI', 'RBAC 权限与数据范围'],
    evidence: [
      {
        project: '氪量电商（订单与退货闭环）',
        slug: 'keliang-shop',
        detail: '守住订单支付、运费模板、门店自提核销与退货退款状态机边界，获评公司年度优秀实习生。',
      },
      {
        project: '荔泉鲜生 & AI 学习平台',
        slug: 'lqxs-platform',
        detail: '实现经营概览实时聚合接口与 ApiDocCompletenessTest 文档自动化门禁；搭建 FastAPI 六大业务路由骨架。',
      },
    ],
    engineeringPrinciple: '源码与 OpenAPI 接口契约强绑定，服务端逐项守住权限、金额与状态流转红线。',
  },
  {
    id: 'data-layer',
    index: 'L4',
    name: '数据治理、缓存与迁移层',
    enLabel: 'DATA & MIGRATION SAFETY',
    tagline: '严控数据库版本演进、低内存调优与并发缓存一致性，拒绝脏数据与无备份写库。',
    stack: ['MySQL 8.0', 'PostgreSQL', 'Redis 6/7', 'Flyway 11.7', 'Alembic', 'mysqldump 冷备'],
    evidence: [
      {
        project: '荔泉鲜生（Flyway 双轨治理）',
        slug: 'lqxs-platform',
        detail: 'dev 增量迁移与 prod 基线严格隔离；完成全模块公网 IPv6 客户端字段 varchar(64) 安全扩容与脏数据清理。',
      },
      {
        project: '氪量电商（1.7GB 内存极限调优）',
        slug: 'keliang-shop',
        detail: '针对低内存数据机定制 InnoDB Buffer Pool 384M、关闭非必需开销并建立每日 03:30 压缩冷备机制。',
      },
    ],
    engineeringPrinciple: '数据结构变更必须全部可追溯、可重放、可回滚，绝不在生产库手工盲改。',
  },
  {
    id: 'ops-layer',
    index: 'L5',
    name: '容器编排、边缘加速与生产运维层',
    enLabel: 'DOCKER · OPENRESTY · CI/CD',
    tagline: '从本地一键 Docker 开发到双机生产原子化发布，具备完整独立交付上线能力。',
    stack: ['Docker Compose Watch', 'OpenResty / Nginx', 'GitHub Actions', 'Cloudflare Tunnel', 'Certbot ACME', 'Git Pre-push Hooks'],
    evidence: [
      {
        project: '氪量电商（生产原子化流水线）',
        slug: 'keliang-shop',
        detail: 'OpenResty sendfile 内核直出商品图片 + 30 天缓存、Certbot 每周自动续签与 .prev 快照秒级回滚。',
      },
      {
        project: '荔泉鲜生（零成本公网穿透）',
        slug: 'lqxs-platform',
        detail: 'Cloudflare Tunnel 强制 HTTP/2 + IPv4 绕开国内 UDP 限速，配合 5 秒边缘预热实现稳定公网甲方验收。',
      },
    ],
    engineeringPrinciple: '不在生产服务器做编译，发布必须原子化且自带上一版回退能力，本地环境开箱即跑。',
  },
]

export const aiWorkflowPillars: AiWorkflowStep[] = [
  {
    index: '01',
    title: '领域技能按需路由',
    enTitle: 'DOMAIN SKILL ROUTING',
    summary:
      '把庞大的全栈规范拆解为 8 套独立领域 Skill（Java 后端 / React 工作台 / 小程序 / Docker / UI 审查），每次任务只按需加载 1–3 个技能，精准约束而不污染上下文窗口。',
    concreteArtifact: '.agents/skills/ × 8 + AGENTS.md 全局红线',
    metrics: '0 规范漂移 · 跨项目可复用',
  },
  {
    index: '02',
    title: '源码契约先行与并行隔离',
    enTitle: 'SPEC-FIRST & WORKTREE PARALLEL',
    summary:
      '开工前先对齐后端 *SaveReqVO / 枚举 / 权限码与现有上下游引用；多任务并行时严格划分写集归属与独立 Git Worktree，避免并发覆盖与主线污染。',
    concreteArtifact: 'OpenAPI 契约对账 + 独立分支 + Pre-push 钩子',
    metrics: '27+ PR 零直推事故',
  },
  {
    index: '03',
    title: '自动化质量门禁防线',
    enTitle: 'AUTOMATED QUALITY GATES',
    summary:
      '把容易被 AI 和人工同时疏漏的问题固化为机器门禁：接口改动必过 ApiDocCompletenessTest 文档检查，React 打包必过零循环依赖检测，数据库演进严走 Flyway / Alembic。',
    concreteArtifact: 'ApiDocCompletenessTest + Rollup Zero-Cycle Guard',
    metrics: '文档与源码 100% 同步',
  },
  {
    index: '04',
    title: '多规格矩阵与看图真人闭环',
    enTitle: 'REAL-ENV VISUAL & FLOW SIGN-OFF',
    summary:
      '绝不靠“编译通过”或 Mock 单测判交付：涉及电商交易必须跑通单/多规格 + 多状态机真写闭环，所有界面改动必须在 390px 移动与 1440px 桌面实景截屏核查后放行。',
    concreteArtifact: '双端实景截屏核查 + 端到端写操作验证表',
    metrics: '真实生产 0 占位、0 白屏',
  },
]

export const experiences: ExperienceItem[] = [
  {
    period: '2026.09 — 2027.01',
    title: '全栈研发实习生（获评 2027 年度优秀实习生）',
    company: '广州氪量数据科技有限公司',
    location: '广州',
    type: '企业实习 · 官方表彰',
    honorBadge: '2027年度优秀实习生',
    summary:
      '深入参与企业级一体化电商平台「氪量电商」全链路研发与生产上线，覆盖 Java 21 后端、Next.js 16 运营中台、Vue 装修微岛、UniApp 商城端及双机低内存生产运维体系建设。',
    highlights: [
      '主力承接订单流程与退货退款核心业务环节：落地仅退款 / 退货退款审核流、实付金额上限与状态前置校验、物流跟踪及售后单闭环，获公司正式颁证表彰。',
      '推进 Next.js 16 + React 19 + HeroUI V3 渐进式平替旧后台，修复字典缓存失败锁死、快递配置阻断与复杂表单交互问题，兼顾 Vue 装修微岛稳定运行。',
      '完成 C 端 H5/小程序体验重构（品牌海报二维码分享、宽屏魔方防裁切等）及双机低内存 OpenResty + GitHub Actions 原子化发布回滚落地。',
    ],
  },
  {
    period: '2026.04 — 至今',
    title: '全栈架构主导 · AI-Native 工程体系构建',
    company: '荔泉鲜生全链路平台 & AI 工程项目集',
    location: '广州 / 远程协作',
    type: '核心全栈主导',
    summary:
      '主导 5 子仓全链路生鲜电商「荔泉鲜生」现代化演进，并同期探索 Python FastAPI AI 学习平台与多 Agent 团队协作底座，沉淀可复用的 AI 工程交付方法论。',
    highlights: [
      '完成 Spring Boot 3.5.9 实时经营概览聚合接口、公网 IPv6 字段全模块 Flyway 扩容与 OpenAPI 文档完整性自动化门禁。',
      '主导 React 新经营工作台（ECharts 6 + Storybook + 生产拆包零循环门禁）与 UniApp Next 新一代小程序重构，通过 Cloudflare Tunnel 零成本搭建公网双端验收环境。',
      '设计 8 套 .agents/skills/ 领域 AI 技能包与多 Agent 并行交验规范，并基于 Python 3.12 + FastAPI + PostgreSQL 搭建 AI 学习平台六大核心业务路由。',
    ],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-eng',
    label: 'AI 工程化与应用',
    enLabel: 'AI ENGINEERING',
    proficiency: '核心差异化优势',
    items: [
      'AI Agent Skills 架构',
      '多 Agent 协作与 Worktree 隔离',
      'Prompt / 知识检索编排',
      '契约驱动与自动化门禁',
      'Python 3.12 / FastAPI',
      'AI 辅助全栈重构与测试',
    ],
    note: '将 AI 深度融入需求拆解、跨端开发、代码审查与视觉验收全流程，具备把 AI 落地为真实生产力的体系化经验。',
  },
  {
    id: 'frontend',
    label: '前端与多端交互',
    enLabel: 'FRONTEND & MULTI-END',
    proficiency: '主力生产栈',
    items: [
      'React 19 / Next.js 16',
      'TypeScript',
      'Vue 3 / Pinia',
      'UniApp / 微信小程序',
      'Tailwind CSS v4 / UnoCSS',
      'Motion / GSAP ScrollTrigger',
      'shadcn/ui / HeroUI / Storybook',
      'ECharts 6 / Vite',
    ],
    note: '既能驾驭复杂企业中台、组件库与拆包优化，也能打造电影级交互动效与高质感 C 端体验。',
  },
  {
    id: 'backend',
    label: '服务端与数据存储',
    enLabel: 'BACKEND & DATA',
    proficiency: '全链路闭环',
    items: [
      'Java 21 / Spring Boot 3.5',
      'MyBatis-Plus / OpenAPI Knife4j',
      'MySQL 8.0 / PostgreSQL',
      'Redis 6 & 7',
      'Flyway 11.7 / Alembic',
      'RBAC 菜单与数据范围权限',
      '订单 / 支付 / 售后状态机',
    ],
    note: '熟悉电商交易核心状态机、数据库双轨迁移、接口安全校验与文档自动化测试。',
  },
  {
    id: 'devops',
    label: '容器化与生产运维',
    enLabel: 'DEVOPS & INFRA',
    proficiency: '独立上线能力',
    items: [
      'Docker / Compose Watch',
      'OpenResty / Nginx',
      'GitHub Actions CI/CD',
      'Cloudflare Tunnel 边缘优化',
      'Certbot HTTPS 自动续签',
      '低内存服务器调优与冷备',
      'Git Submodule / Pre-push Hooks',
    ],
    note: '具备从 0 到 1 搭通生产域名、HTTPS、原子化发布、秒级回滚与内网穿透演示的实战履历。',
  },
]

export const contactLinks: ContactChannel[] = [
  {
    id: 'email',
    label: '电子邮箱',
    enLabel: 'EMAIL',
    value: '3532759780@qq.com',
    href: 'mailto:3532759780@qq.com',
    copyable: true,
    hint: '推荐用于面试邀约与岗位 JD 发送，24 小时内回复',
  },
  {
    id: 'wechat',
    label: '微信直连',
    enLabel: 'WECHAT',
    value: 'mskdftj',
    copyable: true,
    hint: '添加时请备注公司与岗位方向，方便第一时间沟通',
  },
  {
    id: 'github',
    label: 'GitHub 主页',
    enLabel: 'GITHUB',
    value: 'github.com/chenqsq',
    href: 'https://github.com/chenqsq',
    copyable: true,
    hint: '公开代码仓库、部署记录与开源实验作品',
  },
]

export const liveShowcaseLinks: LiveDemoLink[] = [
  {
    label: '氪量电商 · 生产企业中台',
    shortLabel: '氪量中台',
    url: 'https://shop-next.admin.keliangtec.com.cn/',
    envType: 'production',
    envLabel: '生产线上',
    device: 'desktop',
  },
  {
    label: '氪量电商 · 生产商城 C 端',
    shortLabel: '氪量商城',
    url: 'https://shop-next.keliangtec.com.cn/',
    envType: 'production',
    envLabel: '生产线上',
    device: 'mobile',
  },
  {
    label: '荔泉鲜生 · React 经营工作台',
    shortLabel: '荔泉工作台',
    url: 'https://react.chenqsq.dpdns.org/',
    envType: 'tunnel',
    envLabel: 'Tunnel 实时',
    device: 'desktop',
  },
  {
    label: '荔泉鲜生 · UniApp Next 顾客端',
    shortLabel: '荔泉 H5',
    url: 'https://h5.chenqsq.dpdns.org/',
    envType: 'tunnel',
    envLabel: 'Tunnel 实时',
    device: 'mobile',
  },
]

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return projects.find((item) => item.slug === slug)
}
