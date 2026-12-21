import {
  aiWorkflowPillars,
  architectureLayers,
  experiences,
  honorCertificate,
  liveShowcaseLinks,
  profile,
  projects,
  skillGroups,
} from '../../content/site'

export type EvidenceLink = {
  label: string
  to?: string
  href?: string
  kind: 'route' | 'external' | 'honor'
}

export type KnowledgeEntry = {
  id: string
  title: string
  keywords: string[]
  answer: string
  evidence: EvidenceLink[]
}

export const quickPrompts: string[] = [
  '30 秒总结陈炯甫的 AI 与全栈核心竞争力',
  '他在氪量电商的订单与退货链路具体做了什么？',
  '他是如何把 AI Agent 落地到真实工程团队的？',
  '对比氪量电商和荔泉鲜生的全栈架构与工程亮点',
  '作为技术面试官，可以深挖哪 3 个硬核问题？',
  '如何查看线上真实系统、荣誉证书与联系方式？',
]

export const presetJds: { label: string; text: string }[] = [
  {
    label: 'AI 应用全栈工程师',
    text: '岗位职责：负责 AI 应用与企业级 Web 系统的全栈设计与落地，使用 React / TypeScript / Next.js 构建现代交互体验，配合 Java Spring Boot 或 Python FastAPI 开发高可靠后端接口与 PostgreSQL / MySQL / Redis 数据层；熟悉 AI Agent 工作流、Prompt 编排与 Docker 容器化部署，具备独立上线与工程质量治理能力。',
  },
  {
    label: '全栈开发工程师（广深电商）',
    text: '岗位要求：熟悉 Java / Spring Boot / MyBatis-Plus 与 MySQL / Redis，有真实电商订单、支付、售后退货或会员营销开发经验；前端熟练掌握 React / Vue 3 / UniApp 微信小程序与 TypeScript；了解 Nginx / OpenResty、Docker Compose、CI/CD 自动化发布与数据库迁移（Flyway）。',
  },
  {
    label: '高级前端 / 产品型前端',
    text: '岗位要求：精通 React 19 / Next.js / Vue 3 / TypeScript，具备中台大型系统重构与渐进式迁移经验；熟悉 Tailwind CSS、GSAP / Framer Motion 复杂动效与性能优化、Storybook 组件化与 Rollup / Vite 构建打包优化，有良好的审美与跨端联调能力。',
  },
]

export const knowledgeEntries: KnowledgeEntry[] = [
  {
    id: 'summary-30s',
    title: '30 秒核心竞争力速览',
    keywords: ['30秒', '总结', '介绍', '竞争力', '优势', '画像', '定位', '谁', '概览', '简历', '全栈', 'ai'],
    answer: `**陈炯甫 · AI-Native 全栈工程师（期望城市：广州 / 深圳）**

核心辨识度在于**「企业级多端全栈生产交付」×「体系化 AI Engineering 提效」**的复合能力：

1. **真系统、真上线、真验证**：名下 **4 个 HTTPS 公网系统当前可直接体验**——氪量电商双端生产上线（OpenResty 双机低内存架构）、荔泉鲜生双端实时演示（Cloudflare Tunnel），覆盖 **84 项企业级电商功能闭环**。
2. **双语后端 + 现代多端全栈**：后端兼具 **Java 21 / Spring Boot 3.5**（稳交易）与 **Python 3.12 / FastAPI**（敏 AI）；前端通吃 **React 19 / Next.js 16 / Vue 3 / UniApp**，且具备高完成度动效与组件库治理能力。
3. **AI 工程化不是口号**：沉淀 **8 套生产落地 \`.agents/skills/\` 领域技能**、\`AGENTS.md\` 工程红线、多 Agent 并行隔离与自动化文档/拆包门禁，把 AI 变成可审查、可回滚的工业级生产力。
4. **官方荣誉背书**：在广州氪量数据科技有限公司订单与退货核心链路交付中获评 **「2027年度优秀实习生」**，以实战产出打破学历偏见。`,
    evidence: [
      { label: '查看氪量电商深度复盘', to: '/projects/keliang-shop', kind: 'route' },
      { label: '查看荔泉鲜生与 AI Skills', to: '/projects/lqxs-platform', kind: 'route' },
      { label: '查看结构化简历', to: '/resume', kind: 'route' },
    ],
  },
  {
    id: 'keliang-order',
    title: '氪量电商 · 订单与退货核心链路',
    keywords: ['氪量', '订单', '退货', '退款', '售后', '实习', '优秀实习生', '证书', '84', '功能手册', '履约'],
    answer: `在 **广州氪量数据科技有限公司** 负责一体化电商平台「氪量电商」（6 大模块共 84 项功能点）核心研发期间，订单与退货退款是陈炯甫获评 **「2027年度优秀实习生」** 的关键贡献环节：

- **强状态机与资金安全校验**：打通“购物车 → 确认订单（快递运费模板 / 门店自提核销 + 优惠券门槛 + 积分抵扣上限）→ 收银台支付 → 履约发货/核销 → 售后退款”全链路；严守**未付款禁售后、未发货禁退货退款、退款金额不可超单品实付上限**等关键边界。
- **双通道售后闭环**：分别落地「仅退款（审核通过即原路退款）」与「退货退款（审核通过 → 买家寄回回填运单 → 商家收货验货 → 退款单状态追踪）」，明确区分审核通过、发起退款与渠道实际到账。
- **跨端联调排障**：在 Next.js 16 + React 19 中台修复字典缓存失败锁死、快递公司新增阻断、商品多规格与订单表单交互缺陷，保障项目按期稳定上线。`,
    evidence: [
      { label: '氪量电商深度复盘', to: '/projects/keliang-shop', kind: 'route' },
      { label: '体验氪量生产中台', href: 'https://shop-next.admin.keliangtec.com.cn/', kind: 'external' },
      { label: '查看优秀实习生证书原件', kind: 'honor' },
    ],
  },
  {
    id: 'keliang-arch',
    title: '氪量电商 · 微岛迁移与双机低内存运维',
    keywords: ['微岛', 'island', 'next', 'nextjs', '装修', '双机', '低内存', 'openresty', 'sendfile', '回滚', 'ci/cd', '部署', '运维'],
    answer: `氪量电商在架构选型与生产运维上体现了极强的务实权衡能力：

1. **Next.js 16 主壳 + Vue 装修微岛（选择性平替）**：旧 Vue 3 后台的可视化商城装修器与表单构建器历史耦合极重，直接重写风险极高。因此采用 React 19 + Next.js 16 + HeroUI V3 接管登录、权限、商品、营销、订单等 90% 高频业务，仅将装修编辑器隔离为独立 Vue 微岛静态部署，兼顾演进速度与系统稳定。
2. **双机低内存物理隔离（应用 4C 3.6G + 数据 2C 1.7G）**：MySQL 8 精细调优（\`innodb_buffer_pool_size=384M\`、关闭 \`performance_schema\`、每日 03:30 压缩冷备）；OpenResty 通过只读挂载磁盘配合内核 **\`sendfile\` 直出商品图片 + 30 天强缓存**，完全绕开 Java 堆内存开销。
3. **云端零编译 + \`.prev\` 原子化回滚**：通过 GitHub Actions 流水线打包构建制品，服务器仅解压校验 \`current-manifest.json\` 并自动保留上一版 \`.prev\` 快照，故障时秒级回滚。`,
    evidence: [
      { label: '查看氪量架构图与实景', to: '/projects/keliang-shop', kind: 'route' },
      { label: '体验氪量商城 C 端', href: 'https://shop-next.keliangtec.com.cn/', kind: 'external' },
    ],
  },
  {
    id: 'ai-workflow',
    title: 'AI-Native 工程体系与 8 套领域 Skills',
    keywords: ['ai', 'agent', 'skill', 'skills', '工作流', '提效', '多agent', 'agents.md', '门禁', 'fastapi', 'python', '学习平台', 'ai-team'],
    answer: `陈炯甫对 AI 的实践远不止“用工具补全代码”，而是构建了一套 **可复制、可审计的 AI-Native 工程治理体系**：

1. **8 套领域技能按需路由（\`.agents/skills/\`）**：在荔泉鲜生 5 子仓项目中，将 Java 后端、React 工作台、Vue/小程序、UniApp Next、Docker 编排、UI 视觉审查拆分为 8 套专项 Skill，任务执行时仅加载 1–3 个技能，避免上下文污染。
2. **源码唯一真理 + 自动化门禁**：AI 产出仅视为候选代码，必须通过 **\`ApiDocCompletenessTest\`（OpenAPI/Knife4j 文档强校验）**、**React 生产拆包零循环门禁**、Flyway 增量迁移与 \`.githooks/pre-push\` 防直推保护。
3. **多规格 × 多状态真人闭环与看图验收**：涉及电商改动必须实测单规格 + 多规格联动及完整状态流转，界面改动必须在 390px / 1440px 实景截图视觉核查。
4. **AI 应用全栈实践**：除 \`ai-team-core\` 多 Agent 协作底座外，还基于 **Python 3.12 + FastAPI + PostgreSQL + Alembic** 搭建了 AI 学习平台六大业务路由，并把混合推理 + JD 匹配引擎直接做进了当前个人站。`,
    evidence: [
      { label: 'AI 工程底座深度拆解', to: '/projects/ai-engineering', kind: 'route' },
      { label: '荔泉鲜生 8 套 Skills 实践', to: '/projects/lqxs-platform', kind: 'route' },
    ],
  },
  {
    id: 'lqxs-arch',
    title: '荔泉鲜生 · 5 子仓全栈与工程治理',
    keywords: ['荔泉', 'lqxs', '生鲜', '拆包', '循环', 'tunnel', 'cloudflare', 'storybook', 'uniapp', 'ipv6', 'flyway', 'docker', '对比'],
    answer: `**荔泉鲜生（\`lqxspromax\`）** 与 **氪量电商** 共同构成陈炯甫的全栈双代表作，各有侧重、互为印证：

- **氪量电商**侧重**企业商业闭环、订单退货核心业务、Next.js 16 渐进替代与低内存双机生产运维**（已双端上线）。
- **荔泉鲜生**侧重**5 子仓现代化并行演进、工程治理门禁与 AI-Native 研发体系**：
  - 后端 \`Spring Boot 3.5.9 + Java 21 + Flyway 11.7\`：新增实时经营概览聚合接口、完成全模块公网 IPv6 字段扩容至 \`varchar(64)\`、强制 \`ApiDocCompletenessTest\` 接口文档门禁；
  - 前端 \`React + TypeScript + shadcn/ui + ECharts 6 + Storybook\`：沉淀**生产拆包零循环门禁与防白屏机制**；新一代 \`UniApp Next\` 锁定 430px 桌面手机画幅防跑偏；
  - 容器与公网演示：Docker Desktop 一键启动（Compose Watch 热更新 + 国内换源），并通过 **Cloudflare Tunnel（强制 HTTP/2 + IPv4 绕开 UDP 限速）+ 边缘预热**实现零服务器成本公网实时验收。`,
    evidence: [
      { label: '荔泉鲜生深度复盘', to: '/projects/lqxs-platform', kind: 'route' },
      { label: '体验荔泉 React 工作台', href: 'https://react.chenqsq.dpdns.org/', kind: 'external' },
      { label: '体验荔泉顾客端 H5', href: 'https://h5.chenqsq.dpdns.org/', kind: 'external' },
    ],
  },
  {
    id: 'interview-questions',
    title: '给技术面试官的 3 个深度追问建议',
    keywords: ['面试官', '追问', '提问', '考察', '难点', '深挖', '面试', '问题'],
    answer: `如果你是技术面试官，建议从以下 **3 个高区分度真实工程议题** 切入深挖，能快速验证陈炯甫的一线实战深度：

1. **架构演进与拆包防白屏**：
   > “在氪量电商用 Next.js 16 渐进替代 Vue 后台时，登录态、权限与装修微岛之间是如何划清边界的？在荔泉鲜生中又是怎么排查并根治 React 生产拆包循环依赖白屏的？”
2. **交易状态机与生产低内存排障**：
   > “订单拆单、优惠券/积分抵扣上限与仅退款/退货退款状态机如何防止并发超退或非法状态跃迁？在 1.7GB 内存数据机与 3.6GB 应用机上，你们对 MySQL、JVM 和 OpenResty \`sendfile\` 做了哪些参数取舍？”
3. **AI-Native 工程治理边界**：
   > “当你用多 Agent 和 8 套领域 Skills 加速 5 子仓开发时，遇到过哪些 AI 幻觉或越界改库风险？你的自动化门禁与人类闭环验收是如何把控最终代码质量的？”`,
    evidence: [
      { label: '查看全部项目深度复盘', to: '/projects', kind: 'route' },
      { label: '打开结构化简历', to: '/resume', kind: 'route' },
    ],
  },
  {
    id: 'contact-education',
    title: '教育背景、公网体验与联系方式',
    keywords: ['联系', '邮箱', '微信', 'github', '学历', '教育', '学校', '专业', '专科', '城市', '广州', '深圳', '薪资', '到岗', '链接', '地址'],
    answer: `以下是陈炯甫的真实核验信息与全部公网直达入口：

- **期望城市**：广州 / 深圳（开放 AI 应用全栈 / 全栈开发 / 高级前端岗位）
- **教育背景**：${profile.education.school} · ${profile.education.major}（${profile.education.degree}，${profile.education.period}）
- **联系渠道**：
  - 电子邮箱：\`${profile.email}\`
  - 微信直连：\`${profile.wechat}\`
  - GitHub：\`github.com/${profile.githubHandle}\`
- **当前可直接点开的公网真系统**：
  - 氪量电商生产中台：\`shop-next.admin.keliangtec.com.cn\`
  - 氪量电商商城 C 端：\`shop-next.keliangtec.com.cn\`
  - 荔泉鲜生 React 工作台：\`react.chenqsq.dpdns.org\`
  - 荔泉鲜生顾客端 H5：\`h5.chenqsq.dpdns.org\`
  - 星月平安夜互动站：\`chenqsq.github.io/silent-night\``,
    evidence: [
      { label: '前往联系与一键复制', to: '/contact', kind: 'route' },
      { label: '打开 A4 可打印简历', to: '/resume', kind: 'route' },
      { label: '查看优秀实习生原件', kind: 'honor' },
    ],
  },
  {
    id: 'silent-night',
    title: '星月平安夜与前端审美掌控力',
    keywords: ['星月', '平安夜', '圣诞', '明信片', '动画', '动效', '审美', 'canvas', 'gsap', 'motion', '视觉'],
    answer: `**星月平安夜（Silent Night）** 与当前你正在浏览的个人作品集，共同验证了陈炯甫在**高审美视觉与复杂交互动效**上的掌控力：

- **星月平安夜**通过极光夜空、雪山林线、60fps 旋转粒子圣诞树、角色微交互与 Web Audio 八音盒切歌，在轻量化单页中做到电影氛围与情感温度兼具。
- **本个人站（React 19）**则严格采用 **Obsidian Precision Gallery** 克制配色，结合 **Motion + GSAP ScrollTrigger** 实现电影遮罩升幕、桌面端阻尼视差、2x 高清设备画框展陈与 \`@media print\` 瑞士纸本 A4 打印，兼顾高级质感与极致加载性能。`,
    evidence: [
      { label: '在线体验星月平安夜', href: 'https://chenqsq.github.io/silent-night/', kind: 'external' },
      { label: '查看星月平安夜案例页', to: '/projects/silent-night', kind: 'route' },
    ],
  },
]

export function buildSystemPrompt(): string {
  const projectSummary = projects
    .map(
      (p) =>
        `- ${p.name}（${p.period}，${p.organization}，角色：${p.role}）：${p.summary} 核心栈：${p.stack.join(' / ')}。公网入口：${p.liveDemos.map((d) => `${d.label} ${d.url}`).join('；') || '无'}`,
    )
    .join('\n')

  const expSummary = experiences
    .map((e) => `- ${e.period} ${e.company}（${e.title}）：${e.highlights.join('；')}`)
    .join('\n')

  const skillSummary = skillGroups.map((s) => `- ${s.label}：${s.items.join('、')}`).join('\n')
  const aiSummary = aiWorkflowPillars.map((a) => `- ${a.title}：${a.summary}`).join('\n')
  const layerSummary = architectureLayers.map((l) => `- ${l.name}：${l.tagline}`).join('\n')

  return `你是「陈炯甫」的个人 AI 工程分身与专业面试官助手，嵌入在其公网个人作品集网站中。
请始终用专业、简洁、克制、以事实证据为导向的中文回答招聘方与技术面试官的问题，绝不编造未核实的经历、数据或敏感凭据（不泄露任何私有服务器 IP、面板端口或密码）。

【基础档案】
- 姓名：${profile.name}（${profile.enName}）
- 定位：${profile.title}（${profile.shortRole}）
- 期望城市：${profile.location}；目标岗位：${profile.targetRoles.join(' / ')}
- 教育背景：${profile.education.school} · ${profile.education.major}（${profile.education.degree}，${profile.education.period}）
- 联系方式：邮箱 ${profile.email}，微信 ${profile.wechat}，GitHub ${profile.githubUrl}
- 官方荣誉：${honorCertificate.issuer}「${honorCertificate.title}」（${honorCertificate.date}）——评语：“${honorCertificate.quote}”

【核心项目】
${projectSummary}

【公网在线系统】
${liveShowcaseLinks.map((l) => `- ${l.label}：${l.url}（${l.envLabel}）`).join('\n')}

【经历亮点】
${expSummary}

【五层全栈与 AI 能力】
${layerSummary}

【AI-Native 工程方法论】
${aiSummary}

【技能矩阵】
${skillSummary}`
}
