export type ProjectCategory = 'all' | 'fullstack' | 'creative'

export type LiveDemoLink = {
  label: string
  shortLabel: string
  url: string
  envLabel: string
  device: 'desktop' | 'mobile'
}

export type GalleryItem = {
  id: string
  tabLabel: string
  title: string
  caption: string
  src: string
  device: 'desktop' | 'mobile'
  framed?: boolean
  domain?: string
}

export type ProjectContribution = {
  area: string
  skills: string[]
  whatIDid: string
}

export type ProjectCase = {
  slug: string
  name: string
  tagline: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  period: string
  organization: string
  role: string
  summary: string
  myContributions: ProjectContribution[]
  challenge: string
  solution: string
  aiPractice: string
  architectureDecisions: { title: string; detail: string }[]
  archDiagramKey: 'keliang' | 'lqxs' | 'silent-night'
  stack: string[]
  liveDemos: LiveDemoLink[]
  repoUrl?: string
  gallery: GalleryItem[]
  aiPrompts: string[]
}

export type SkillCategory = {
  id: string
  title: string
  skills: string[]
  provenIn: { label: string; to: string }[]
  summary: string
}

export type AiPracticeItem = {
  title: string
  whatItSolves: string
  howIDoIt: string
  artifact: string
}

export type ExperienceItem = {
  period: string
  company: string
  location: string
  role: string
  honorTag?: string
  summary: string
  bullets: { lead: string; detail: string; skills: string[] }[]
}

export type ContactChannel = {
  id: string
  label: string
  value: string
  href?: string
  copyable?: boolean
  note: string
}

export const profile = {
  name: '陈炯甫',
  role: '全栈开发 / AI 应用开发工程师',
  location: '广州 / 深圳',
  email: '3532759780@qq.com',
  wechat: 'mskdftj',
  githubUrl: 'https://github.com/chenqsq',
  githubHandle: 'chenqsq',
  intro:
    '主要从事 Java + React / Vue + 小程序全栈开发，也把 AI 工作流真正落地到多仓研发与质量验收里。在广州氪量数据科技有限公司实习期间，负责订单与退货核心链路并获评「2027年度优秀实习生」。下面展示的项目均有线上地址和高清实景，可以直接点开体验。',
  education: {
    school: '广州南洋理工职业学院',
    major: '计算机应用技术',
    degree: '专科',
    period: '2024 — 2027（2027 届）',
    note: '在校期间持续参与企业级全栈系统实战，注重代码质量、真实上线与完整业务闭环。',
  },
}

export const honorCertificate = {
  title: '2027年度优秀实习生',
  issuer: '广州氪量数据科技有限公司',
  date: '2027 年 1 月',
  quote:
    '快速理解业务需求并高质量完成任务；在订单流程与退货处理等核心环节中责任心强、协作良好，为项目按期推进作出积极贡献，获团队一致认可。',
  imageSrc: 'assets/honor/keliang-intern-2027.webp',
  highlights: [
    '负责电商订单流转、仅退款与退货退款核心状态机和金额边界校验',
    '打通 Next.js 16 运营中台、Vue 装修微岛、UniApp C 端与 Spring Boot 后端联调',
    '编写双机低内存生产运维手册并落地自动化发布与版本回滚流程',
  ],
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: '前端与多端开发',
    skills: [
      'React 19',
      'Next.js 16',
      'TypeScript',
      'Vue 3',
      'UniApp / 微信小程序',
      'Tailwind CSS',
      'Storybook / ECharts',
    ],
    provenIn: [
      { label: '氪量电商中台与 C 端', to: '/projects/keliang-shop' },
      { label: '荔泉鲜生 React 工作台', to: '/projects/lqxs-platform' },
    ],
    summary: '负责过复杂电商运营中台的 React 渐进式重构、小程序多端开发、组件库与生产拆包优化。',
  },
  {
    id: 'backend',
    title: '后端与数据库',
    skills: [
      'Java 21',
      'Spring Boot 3.5',
      'MyBatis-Plus',
      'MySQL 8.0',
      'Redis',
      'Flyway 迁移',
      'OpenAPI / Knife4j',
    ],
    provenIn: [
      { label: '氪量电商订单与售后链路', to: '/projects/keliang-shop' },
      { label: '荔泉鲜生后端与接口门禁', to: '/projects/lqxs-platform' },
    ],
    summary: '能独立设计和维护电商交易、权限、商品多规格与售后状态机，严格规范数据库迁移与接口文档同步。',
  },
  {
    id: 'devops',
    title: '容器化与上线运维',
    skills: [
      'Docker Compose',
      'OpenResty / Nginx',
      'GitHub Actions CI/CD',
      'Cloudflare Tunnel',
      'HTTPS 自动续签',
      '低内存调优与回滚',
    ],
    provenIn: [
      { label: '氪量双机低内存生产部署', to: '/projects/keliang-shop' },
      { label: '荔泉零成本公网穿透演示', to: '/projects/lqxs-platform' },
    ],
    summary: '具备从本地一键容器开发到生产服务器域名、证书、静态缓存优化、原子化发布和秒级回滚的完整上线经验。',
  },
  {
    id: 'ai',
    title: 'AI 工程化提效',
    skills: [
      '领域 Skills 规范拆解',
      'AGENTS.md 工程约束',
      '多 Agent 分支并行',
      '自动化文档/拆包门禁',
      '多端真写与看图验收',
    ],
    provenIn: [
      { label: '荔泉鲜生 8 套 AI Skills', to: '/projects/lqxs-platform' },
      { label: '氪量跨仓协作规范', to: '/projects/keliang-shop' },
    ],
    summary: '在真实多子仓项目里用领域 Skill 和自动化测试门禁约束 AI 输出，保证提效的同时不引入隐性 Bug。',
  },
]

export const projects: ProjectCase[] = [
  {
    slug: 'keliang-shop',
    name: '氪量电商',
    tagline: '企业电商一体化多端平台（4 子仓聚合 · 84 项功能点 · 生产双端已上线）',
    category: 'fullstack',
    categoryLabel: '企业生产项目',
    period: '2026.09 — 2027.01',
    organization: '广州氪量数据科技有限公司（实习核心项目）',
    role: '全栈开发 · 订单与退货核心链路 · 中台重构与生产部署',
    summary:
      '面向品牌直营与门店线上化的企业级电商系统，由 4 个独立 Git 子仓库组成（Java 后端、Next.js 16 新中台、Vue 装修微岛、UniApp 商城端），完整覆盖商品多规格、优惠券营销、会员积分、订单履约、快递自提与售后服务共 84 个功能点，已部署至线上双机生产环境。',
    myContributions: [
      {
        area: '订单履约与退货退款核心链路（获评 2027 年度优秀实习生）',
        skills: ['Java 21', 'Spring Boot 3.5', 'MySQL 8', '状态机校验'],
        whatIDid:
          '打通下单结算、运费模板、门店自提核销到仅退款 / 退货退款的完整闭环；严控未付款禁售后、未发货禁退货退款、退款金额不超实付上限等关键边界，并梳理退货物流回填与退款单状态追踪。',
      },
      {
        area: 'Next.js 16 运营中台渐进式替代 + C 端商城体验改造',
        skills: ['React 19', 'Next.js 16', 'HeroUI V3', 'Vue 3', 'UniApp'],
        whatIDid:
          '采用“React 接管常规业务主流程 + Vue 独立托管历史装修编辑器微岛”策略避免全盘重写风险；修复字典缓存锁死、快递配置阻断与复杂表单问题，并完成 C 端海报二维码分享与桌面宽屏适配。',
      },
      {
        area: '双机低内存生产运维与 CI/CD 原子化发布回滚',
        skills: ['OpenResty', 'Docker', 'GitHub Actions', 'Redis', 'HTTPS'],
        whatIDid:
          '针对应用机（4C 3.6GB）与数据机（2C 1.7GB）做物理隔离与内存调优；用 OpenResty 内核 sendfile 直出商品图并开启 30 天强缓存，落地云端零编译流水线与 .prev 版本秒级回滚。',
      },
    ],
    challenge:
      '旧 Vue 3 后台维护成本高，但内置的可视化商城装修器耦合很深，直接重做周期风险太大；同时生产环境是低内存双机配置，既要扛住多端商品图片读取，又要保证上线不中断、出错能快速回退。',
    solution:
      '前端按模块解耦：Next.js 16 + React 19 作为唯一主入口承接登录、权限、商品、营销与订单，仅把装修器隔离成静态 Vue 微岛；后端把订单与退货状态机边界收紧到服务端校验；运维侧把编译放到 CI，生产机只做原子切换与静态直出。',
    aiPractice:
      '制定多仓协作 AGENTS.md 规范，要求所有业务数据统一走中台接口落盘、不写假 Mock，每次改动后在 390px 手机与 1280px 桌面实景截屏核对，并结合 AI 高效整理出 22 页《企业电商一体化解决方案及产品功能手册》。',
    architectureDecisions: [
      {
        title: '用「React 主壳 + Vue 装修微岛」代替推倒重来',
        detail:
          '90% 日常运营页面迁到 React 19 + Next.js 16 享受现代开发体验，仅保留历史重度耦合的可视化装修器为独立微岛静态站点，兼顾迭代效率与上线稳妥性。',
      },
      {
        title: 'OpenResty sendfile 直出图片，给 Java 后端减负',
        detail:
          '在 3.6GB 内存应用机上，通过 OpenResty 只读挂载文件存储目录直接内核发送商品图并加 30 天缓存，避免大量图片请求经过 JVM 造成内存抖动。',
      },
      {
        title: '云端零编译 + .prev 快照秒级回滚',
        detail:
          '所有构建在 GitHub Actions 完成，服务器只解压验证版本清单并自动保留上一版 JAR / standalone.prev / index.prev，出问题可立即切回。',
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
        label: '打开生产企业中台',
        shortLabel: '生产中台',
        url: 'https://shop-next.admin.keliangtec.com.cn/',
        envLabel: '线上生产环境',
        device: 'desktop',
      },
      {
        label: '打开生产商城 C 端',
        shortLabel: '商城 C 端',
        url: 'https://shop-next.keliangtec.com.cn/',
        envLabel: '线上生产环境',
        device: 'mobile',
      },
    ],
    gallery: [
      {
        id: 'kl-diy',
        tabLabel: '装修编辑器',
        title: '可视化商城装修编辑器（Vue 微岛）',
        caption: '拖拽配置轮播图、分类宫格与商品推荐模块，实时预览 C 端效果。',
        src: 'assets/keliang/diy-editor.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-product',
        tabLabel: '商品中台',
        title: 'Next.js 16 商品详情与规格管理',
        caption: '新版 React 19 管理中台，维护商品基础资料、多规格 SKU、配送方式与运费模板。',
        src: 'assets/keliang/admin-product.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-order',
        tabLabel: '订单中心',
        title: '交易订单多维筛选与售后治理',
        caption: '按订单状态、支付方式、配送类型与时间组合检索，衔接发货、自提核销与退货退款。',
        src: 'assets/keliang/admin-order.webp',
        device: 'desktop',
        domain: 'shop-next.admin.keliangtec.com.cn',
      },
      {
        id: 'kl-c-home',
        tabLabel: 'C 端首页',
        title: '氪量商城移动端首页（UniApp H5 / 小程序）',
        caption: '品牌首页推荐、分类导航与精选好物流，一套代码同时支撑 H5 与微信小程序。',
        src: 'assets/keliang/c-home.webp',
        device: 'mobile',
        framed: true,
        domain: 'shop-next.keliangtec.com.cn',
      },
      {
        id: 'kl-c-cat',
        tabLabel: '分类选购',
        title: '商品分类与多规格选购页',
        caption: '二级类目筛选、快速加购与收藏同步，配合结算页自动核对优惠门槛。',
        src: 'assets/keliang/c-category.webp',
        device: 'mobile',
        framed: true,
        domain: 'shop-next.keliangtec.com.cn',
      },
    ],
    aiPrompts: [
      '陈炯甫在氪量电商的订单与退货链路具体做了什么？',
      '为什么氪量电商采用 Next.js 16 主壳 + Vue 装修微岛的方案？',
      '氪量电商的双机低内存架构和回滚机制是怎么设计的？',
    ],
  },
  {
    slug: 'lqxs-platform',
    name: '荔泉鲜生',
    tagline: '全链路助农生鲜电商平台（5 子仓并行演进 · 全 Docker 编排 · 8 套 AI 领域 Skills）',
    category: 'fullstack',
    categoryLabel: '全栈主导项目',
    period: '2026.04 — 至今',
    organization: '核心全栈主导项目（广州从化生鲜电商）',
    role: '全栈开发与架构 · React 新工作台 · AI 研发规范建设',
    summary:
      '覆盖平台管理、商家经营工作台与顾客小程序的全链路生鲜电商系统。主仓库聚合 5 个独立子模块，在保持现网 Vue 3 后台与旧小程序稳定运行的同时，并行建设 React 新经营工作台（配 Storybook 组件库）与 UniApp Next 新一代小程序，并通过 Cloudflare Tunnel 提供公网实时体验。',
    myContributions: [
      {
        area: 'React 新经营工作台建设与生产防白屏治理',
        skills: ['React', 'TypeScript', 'shadcn/ui', 'ECharts 6', 'Storybook'],
        whatIDid:
          '落地经营首页实时概览、待办直达与 ECharts 6 趋势图表；针对 Vite/Rollup 复杂打包隐患沉淀“生产拆包零循环门禁 + ErrorBoundary”，配合 UniApp Next 430px 桌面手机画幅居中防跑偏。',
      },
      {
        area: 'Spring Boot 3.5.9 后端能力补齐与自动化门禁',
        skills: ['Java 21', 'Spring Boot 3.5.9', 'Flyway 11.7', 'OpenAPI'],
        whatIDid:
          '开发工作台实时经营概览聚合接口，通过 Flyway 将全模块客户端 IP 字段安全扩容至 varchar(64) 以兼容公网 IPv6；落地 ApiDocCompletenessTest 测试门禁，强制代码与接口文档同步。',
      },
      {
        area: '全容器化开发环境、零成本公网穿透与 8 套 AI Skills 体系',
        skills: ['Docker Compose', 'Cloudflare Tunnel', 'AI Agent Skills', 'Git Hooks'],
        whatIDid:
          '实现仅需 Docker Desktop 的一键启动与国内换源；用 Cloudflare Tunnel（HTTP/2 + IPv4 绕开 UDP 限速）+ 5 秒边缘预热向甲方提供公网实时验收；沉淀 8 套 .agents/skills/ 领域技能包与 27+ PR 规范迭代。',
      },
    ],
    challenge:
      '5 个业务子仓并行推进时，很容易出现接口文档滞后、前端循环依赖白屏、多人/AI 协同误推主分支的问题；同时在没有独立高配测试云服务器的阶段，需要低成本向外部稳定展示最新版本。',
    solution:
      '把质量要求全部写成可执行规则：全仓 6 个仓库安装 pre-push 钩子防直推，后端改接口必过 OpenAPI 完整性单测，前端构建检查零循环依赖，演示环境穿透 Nginx 静态生产镜像而非 Dev Server，并在 .agents/skills/ 下拆分 8 套按需加载的 AI 领域规范。',
    aiPractice:
      '在 .agents/skills/ 中按职责拆分了 lqxs-workflow、lqxs-backend-dev、lqxs-react-admin、lqxs-uniapp-next、lqxs-docker-ops 等 8 套技能文件，每次任务只加载必需的 1–3 套；同时硬性要求“多规格商品与多状态机真写闭环 + 390px/1440px 实景看图验收”，彻底杜绝 AI 幻觉交付。',
    architectureDecisions: [
      {
        title: '用 8 套按需加载的领域 Skills 管住 AI 协作边界',
        detail:
          '不把几千行规范一股脑塞给大模型，而是按后端、React、小程序、Docker 拆成独立技能，执行时按任务路由加载，并用源码契约与自动化门禁兜底。',
      },
      {
        title: '生产拆包零循环门禁 + 静态 Nginx 穿透演示',
        detail:
          '彻底避免穿透 Vite Dev Server 时弱网拉取数百个碎模块白屏的问题；通过 Nginx Gzip + Cloudflare Brotli + 5 秒边缘预热脚本，显著提升公网首次打开速度。',
      },
      {
        title: 'Flyway 开发增量与生产基线严格隔离',
        detail:
          '所有表结构演进走版本化迁移脚本，禁止在开发库误跑生产基线或手工直改生产表，确保团队随时可一键拉起干净一致的新环境。',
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
      'AI Skills',
    ],
    liveDemos: [
      {
        label: '打开 React 经营工作台',
        shortLabel: 'React 工作台',
        url: 'https://react.chenqsq.dpdns.org/',
        envLabel: 'Tunnel 公网演示',
        device: 'desktop',
      },
      {
        label: '打开新一代顾客端 H5',
        shortLabel: '顾客端 H5',
        url: 'https://h5.chenqsq.dpdns.org/',
        envLabel: 'Tunnel 公网演示',
        device: 'mobile',
      },
    ],
    gallery: [
      {
        id: 'lqxs-shell',
        tabLabel: '工作台首页',
        title: 'React 新一代经营工作台主框架',
        caption: '全局快捷搜索、常用业务入口、核心经营指标与待办总览，基于 React + shadcn/ui + Tailwind 构建。',
        src: 'assets/lqxs/admin-shell.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-overview',
        tabLabel: '运营总览',
        title: '商城运营总览与会员转化漏斗',
        caption: '集中展示交易额、访问量、运营待办、8 宫格快捷入口与近 7 天会员转化漏斗。',
        src: 'assets/lqxs/admin-overview.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-login',
        tabLabel: '品牌登录',
        title: '荔泉鲜生经营工作台登录页',
        caption: '从化鲜荔品牌视觉，支持账号密码与短信验证码圆角滑动胶囊切换及拼图安全校验。',
        src: 'assets/lqxs/admin-login.webp',
        device: 'desktop',
        domain: 'react.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-h5-home',
        tabLabel: 'H5 首页',
        title: 'UniApp Next 顾客商城首页',
        caption: '广州从化产地直发视觉，桌面浏览自动居中锁定 430px 手机画幅，避免宽屏跑偏。',
        src: 'assets/lqxs/h5-home.webp',
        device: 'mobile',
        domain: 'h5.chenqsq.dpdns.org',
      },
      {
        id: 'lqxs-h5-detail',
        tabLabel: '商品详情',
        title: '鲜果商品详情与领券下单页',
        caption: '高清大图轮播、产地溯源标识、优惠券领取、规格选择与官方自营旗舰店入口。',
        src: 'assets/lqxs/h5-detail.webp',
        device: 'mobile',
        domain: 'h5.chenqsq.dpdns.org',
      },
    ],
    aiPrompts: [
      '荔泉鲜生的 8 套 AI Skills 具体怎么用在实际开发里的？',
      '介绍一下荔泉鲜生的 React 拆包零循环门禁和 Cloudflare Tunnel 性能优化。',
      '对比一下氪量电商和荔泉鲜生这两个项目的职责与技术差异。',
    ],
  },
  {
    slug: 'silent-night',
    name: '星月平安夜',
    tagline: '个人前端交互作品 · 会下雪的冬夜互动明信片（GitHub Pages 已上线）',
    category: 'creative',
    categoryLabel: '前端交互作品',
    period: '2026.12',
    organization: '个人独立作品',
    role: '设计、动画与前端开发',
    summary:
      '一张打开即玩的冬夜圣诞互动明信片。用 Canvas 粒子雪景、极光夜空、可拖拽旋转的流光圣诞树和 Web Audio 八音盒切歌营造沉浸氛围，作为对企业后台项目之外“前端视觉审美与微交互细腻度”的直观印证。',
    myContributions: [
      {
        area: '60fps 粒子场景与音画微交互',
        skills: ['HTML5 Canvas', 'Web Audio', 'Modern CSS', 'GitHub Pages'],
        whatIDid:
          '独立完成雪景与粒子圣诞树拖拽旋转、点击满月召唤流星雨、点击角色打招呼与底部极简控制坞，零后端依赖纯静态部署，移动端与桌面端均流畅运行。',
      },
    ],
    challenge:
      '在轻量单页静态站里兼顾柔和的冬夜光影质感、稳定的 60fps 粒子渲染以及直观克制的互动控制体验。',
    solution:
      '通过可控密度 Canvas 粒子分层与简洁半透明底部交互坞，把超过 90% 的画面留给场景本身，减少界面干扰。',
    aiPractice:
      '借助 AI 快速打磨动效参数与交互细节，在短时间内完成从创意构思到公网上线的完整闭环。',
    architectureDecisions: [
      {
        title: '克制控件，把画面留给内容',
        detail:
          '全屏只保留底部 5 枚轻量控制按钮，证明除了能写复杂的 B 端中台与后端逻辑，同样具备良好的 C 端交互手感与视觉判断力。',
      },
    ],
    archDiagramKey: 'silent-night',
    stack: ['HTML5 Canvas', 'Web Audio', 'Modern CSS', 'Interactive Motion', 'GitHub Pages'],
    liveDemos: [
      {
        label: '在线打开体验',
        shortLabel: '公网体验',
        url: 'https://chenqsq.github.io/silent-night/',
        envLabel: 'GitHub Pages 在线',
        device: 'desktop',
      },
    ],
    repoUrl: 'https://github.com/chenqsq/silent-night',
    gallery: [
      {
        id: 'sn-main',
        tabLabel: '主场景',
        title: '星月平安夜 · 极光雪景互动主画面',
        caption: '可点击伙伴打招呼、点月亮看流星雨、拖拽旋转粒子圣诞树并切换八音盒曲目。',
        src: 'assets/silent-night/preview.webp',
        device: 'desktop',
        domain: 'chenqsq.github.io/silent-night',
      },
    ],
    aiPrompts: ['星月平安夜体现了陈炯甫哪些前端交互和审美能力？'],
  },
]

export const aiPractices: AiPracticeItem[] = [
  {
    title: '按领域拆分 8 套 AI Skills，避免上下文混乱',
    whatItSolves: '大项目里把所有规矩全扔进一个提示词，模型很容易遗忘约束或改错模块。',
    howIDoIt:
      '在荔泉鲜生项目中把规范拆成 Java 后端、React 工作台、Vue 后台、UniApp Next、Docker 运维、UI 审查等 8 套独立技能，每次任务按需只加载 1–3 套。',
    artifact: '.agents/skills/ × 8 + AGENTS.md',
  },
  {
    title: '自动化门禁兜底，不信任“口头已完成”',
    whatItSolves: 'AI 写代码快，但容易漏改接口文档、引入前端循环依赖或误操作主分支。',
    howIDoIt:
      '用机器规则兜底：后端改动必过 ApiDocCompletenessTest 文档检查，React 打包必过零循环拆包检查，全仓 6 库统一挂载 pre-push 钩子禁止直推主分支。',
    artifact: 'OpenAPI 文档单测 + 零循环拆包门禁 + Git Hooks',
  },
  {
    title: '真实环境多规格 + 看图闭环验收',
    whatItSolves: '只看编译通过或 Mock 单测，上线后依然可能出现页面错位、规格联动异常。',
    howIDoIt:
      '凡是商品与订单改动，必须在本地真实容器跑通单规格与多规格联动及完整状态流转，界面改动必须在 390px 手机与 1440px 桌面实景截屏核对。',
    artifact: '390px / 1440px 双端实景核查 + 真写闭环',
  },
]

export const experiences: ExperienceItem[] = [
  {
    period: '2026.09 — 2027.01',
    company: '广州氪量数据科技有限公司',
    location: '广州',
    role: '全栈研发实习生',
    honorTag: '2027年度优秀实习生',
    summary:
      '参与企业级一体化电商平台「氪量电商」全链路研发与生产上线，覆盖 Java 21 后端、Next.js 16 运营中台、Vue 装修微岛、UniApp C 端及双机低内存运维。',
    bullets: [
      {
        lead: '订单与退货核心链路',
        detail:
          '落地快递运费模板、门店自提核销及仅退款 / 退货退款审核状态机，严守未付款禁售后、未发货禁退货退款与实付金额上限校验，获公司正式颁证表彰。',
        skills: ['Java 21', 'Spring Boot 3.5', 'MySQL'],
      },
      {
        lead: 'Next.js 16 中台迁移与 C 端优化',
        detail:
          '推进 React 19 + HeroUI V3 渐进替代旧后台，排查修复字典缓存失败锁死、快递配置阻断与商品表单问题；完成 C 端海报二维码分享与宽屏适配。',
        skills: ['React 19', 'Next.js 16', 'UniApp'],
      },
      {
        lead: '双机低内存生产发布',
        detail:
          '协同落地应用与数据物理分离拓扑、OpenResty sendfile 图片直出与 30 天缓存、Certbot 自动续签及 GitHub Actions 原子发布与 .prev 秒级回滚。',
        skills: ['OpenResty', 'Docker', 'CI/CD'],
      },
    ],
  },
  {
    period: '2026.04 — 至今',
    company: '荔泉鲜生全链路生鲜电商（核心主导）',
    location: '广州',
    role: '全栈架构与开发',
    summary:
      '主导 5 子仓 A/B/C 三端生鲜电商系统现代化演进，并行落地 React 新经营工作台、UniApp Next 新一代小程序、全 Docker 编排与 AI 协作工程规范。',
    bullets: [
      {
        lead: 'React 新经营工作台与 UniApp Next',
        detail:
          '基于 React + shadcn/ui + ECharts 6 + Storybook 建设新工作台，沉淀生产拆包零循环门禁；重构 UniApp Next 全分包顾客端，锁定 H5 桌面 430px 手机画幅。',
        skills: ['React', 'TypeScript', 'Storybook', 'UniApp Next'],
      },
      {
        lead: 'Spring Boot 后端演进与文档门禁',
        detail:
          '新增工作台实时经营概览聚合接口，通过 Flyway 扩容全模块客户端 IP 字段兼容公网 IPv6，建立 OpenAPI 文档完整性自动化测试门禁。',
        skills: ['Java 21', 'Spring Boot 3.5.9', 'Flyway'],
      },
      {
        lead: '容器化、公网穿透与 AI 规范落地',
        detail:
          '搭建 Docker Desktop 一键开发环境与 Cloudflare Tunnel HTTP/2 零成本公网预览；设计 8 套 .agents/skills/ 领域技能包支撑 27+ PR 规范化迭代。',
        skills: ['Docker Compose', 'Cloudflare Tunnel', 'AI Skills'],
      },
    ],
  },
]

export const contactLinks: ContactChannel[] = [
  {
    id: 'email',
    label: '电子邮箱',
    value: '3532759780@qq.com',
    href: 'mailto:3532759780@qq.com',
    copyable: true,
    note: '适合发送面试邀请或岗位 JD，通常当天回复',
  },
  {
    id: 'wechat',
    label: '微信',
    value: 'mskdftj',
    copyable: true,
    note: '添加时麻烦备注公司与岗位，方便及时通过',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/chenqsq',
    href: 'https://github.com/chenqsq',
    copyable: true,
    note: '查看公开仓库、提交记录与线上部署项目',
  },
]

export const liveShowcaseLinks: LiveDemoLink[] = [
  {
    label: '氪量电商 · 生产中台',
    shortLabel: '氪量中台',
    url: 'https://shop-next.admin.keliangtec.com.cn/',
    envLabel: '生产环境',
    device: 'desktop',
  },
  {
    label: '氪量电商 · 商城 C 端',
    shortLabel: '氪量商城',
    url: 'https://shop-next.keliangtec.com.cn/',
    envLabel: '生产环境',
    device: 'mobile',
  },
  {
    label: '荔泉鲜生 · React 工作台',
    shortLabel: '荔泉工作台',
    url: 'https://react.chenqsq.dpdns.org/',
    envLabel: '公网演示',
    device: 'desktop',
  },
  {
    label: '荔泉鲜生 · 顾客端 H5',
    shortLabel: '荔泉 H5',
    url: 'https://h5.chenqsq.dpdns.org/',
    envLabel: '公网演示',
    device: 'mobile',
  },
]

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return projects.find((item) => item.slug === slug)
}
