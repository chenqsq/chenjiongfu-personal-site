import {
  aiPractices,
  experiences,
  honorCertificate,
  liveShowcaseLinks,
  profile,
  projects,
  skillCategories,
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
  '快速总结陈炯甫的核心技能与代表项目',
  '他在氪量电商的订单与退货链路具体做了什么？',
  '荔泉鲜生的 8 套 AI Skills 和质量门禁怎么落地的？',
  '对比氪量电商和荔泉鲜生这两个项目的技术重点',
  '他的学历、求职城市和联系方式是什么？',
]

export const presetJds: { label: string; text: string }[] = [
  {
    label: '全栈开发工程师',
    text: '熟悉 Java / Spring Boot / MySQL / Redis，有真实电商订单、商品或售后业务经验；前端熟悉 React / Vue 3 / TypeScript / 小程序，了解 Docker、Nginx 与 CI/CD 自动化部署。',
  },
  {
    label: 'AI 应用全栈',
    text: '熟练使用 React / Next.js / TypeScript 构建现代 Web 应用，具备 Java 后端或全栈交付能力，熟悉 AI Agent 工作流、Prompt 与自动化研发提效实践。',
  },
  {
    label: '前端开发工程师',
    text: '熟练掌握 React 19 / Next.js / Vue 3 / TypeScript / UniApp，具备中台大型系统重构、组件库（Storybook）及 Vite 构建打包性能优化经验。',
  },
]

export const knowledgeEntries: KnowledgeEntry[] = [
  {
    id: 'overview',
    title: '核心技能与代表项目速览',
    keywords: ['总结', '介绍', '技能', '优势', '全栈', '项目', '谁', '概览', '简历'],
    answer: `**陈炯甫**（意向城市：广州 / 深圳，全栈开发 / AI 应用开发工程师）的核心经历集中在两套真实上线的多端电商系统：

- **氪量电商（企业实习 · 生产线上）**：负责订单履约与退货退款核心链路（获评广州氪量「2027年度优秀实习生」），推进 Next.js 16 + React 19 中台渐进迁移与 Vue 装修微岛解耦，参与双机低内存 OpenResty 与 CI/CD 回滚上线。
- **荔泉鲜生（核心全栈主导 · 公网实时演示）**：推进 5 子仓现代化演进，落地 React + shadcn/ui + ECharts 6 新经营工作台（含拆包零循环门禁）、UniApp Next 小程序、Spring Boot 3.5.9 接口文档门禁与 Cloudflare Tunnel 零成本公网穿透。
- **AI 工程化实践**：在真实多仓项目里沉淀 8 套 \`.agents/skills/\` 领域技能包、自动化门禁与双端实景验收流程，用规则约束 AI 稳定产出。`,
    evidence: [
      { label: '看氪量电商复盘', to: '/projects/keliang-shop', kind: 'route' },
      { label: '看荔泉鲜生复盘', to: '/projects/lqxs-platform', kind: 'route' },
      { label: '打开完整简历', to: '/resume', kind: 'route' },
    ],
  },
  {
    id: 'keliang-order',
    title: '氪量电商 · 订单与退货核心链路',
    keywords: ['氪量', '订单', '退货', '退款', '售后', '实习', '优秀实习生', '证书', '84'],
    answer: `在广州氪量数据科技有限公司实习期间，订单与退货处理是陈炯甫获评 **「2027年度优秀实习生」** 的核心贡献部分：

- **业务状态机与边界校验**：打通结算、运费模板、门店自提核销、仅退款与退货退款全链路；严格拦截未付款申请售后、未发货申请退货退款以及超实付金额退款等异常路径。
- **退货退款双路径**：区分「仅退款」审核后原路退回与「退货退款」买家回填运单、商家验货再退款，清晰区分审核通过、发起退款与渠道到账状态。
- **跨端联调排障**：同步在 Next.js 16 中台修复字典缓存锁死、快递公司新增阻断与订单表单交互缺陷，保障按期交付。`,
    evidence: [
      { label: '氪量电商详情', to: '/projects/keliang-shop', kind: 'route' },
      { label: '打开氪量生产中台', href: 'https://shop-next.admin.keliangtec.com.cn/', kind: 'external' },
      { label: '查看荣誉证书原件', kind: 'honor' },
    ],
  },
  {
    id: 'keliang-arch',
    title: '氪量电商 · 微岛迁移与双机运维',
    keywords: ['微岛', 'next', 'nextjs', '装修', '双机', '低内存', 'openresty', 'sendfile', '回滚', 'ci/cd', '部署'],
    answer: `氪量电商的两个核心架构决策：

1. **Next.js 16 主壳 + Vue 装修微岛**：没有对历史耦合极重的商城装修器强行推倒重写，而是让 React 19 + Next.js 16 接管 90% 常规运营页面，把装修器隔离为独立 Vue 微岛静态托管，风险可控。
2. **低内存双机分离 + OpenResty \`sendfile\`**：应用机（4C 3.6GB）与数据机（2C 1.7GB）物理隔离；OpenResty 只读挂载文件目录直出商品图片并设置 30 天强缓存，绕开 JVM 内存占用；发布包在 CI 编译，生产机保留 \`.prev\` 快照支持秒级回滚。`,
    evidence: [
      { label: '查看氪量架构图', to: '/projects/keliang-shop', kind: 'route' },
      { label: '打开氪量商城 C 端', href: 'https://shop-next.keliangtec.com.cn/', kind: 'external' },
    ],
  },
  {
    id: 'lqxs-ai',
    title: '荔泉鲜生 · AI Skills 与工程门禁',
    keywords: ['荔泉', 'lqxs', 'ai', 'skill', 'skills', 'agent', '门禁', '拆包', 'tunnel', 'cloudflare', 'docker', 'flyway', '对比'],
    answer: `**荔泉鲜生** 集中体现了陈炯甫的多子仓全栈治理与 AI 工程化落地能力：

- **8 套领域 AI Skills（\`.agents/skills/\`）**：按 Java 后端、React 工作台、Vue 后台、UniApp Next、Docker 运维、UI 审查拆分，按任务按需加载 1–3 套，避免上下文污染。
- **机器门禁兜底**：后端接口改动必过 \`ApiDocCompletenessTest\`（强制 OpenAPI 注解同步），React 生产构建落实**零循环拆包门禁**防白屏，全仓 6 库配置 \`pre-push\` 防直推。
- **零成本公网穿透**：本地 Docker Compose 一键启停，通过 Cloudflare Tunnel（HTTP/2 + IPv4 避开 UDP 限速）穿透 Nginx 静态镜像并配合 5 秒边缘预热实现稳定公网演示。`,
    evidence: [
      { label: '荔泉鲜生详情', to: '/projects/lqxs-platform', kind: 'route' },
      { label: '打开荔泉 React 工作台', href: 'https://react.chenqsq.dpdns.org/', kind: 'external' },
      { label: '打开荔泉顾客端 H5', href: 'https://h5.chenqsq.dpdns.org/', kind: 'external' },
    ],
  },
  {
    id: 'contact',
    title: '学历、期望城市与联系方式',
    keywords: ['学历', '学校', '专业', '专科', '教育', '联系', '邮箱', '微信', 'github', '城市', '广州', '深圳'],
    answer: `- **意向城市**：${profile.location}（${profile.role}）
- **教育背景**：${profile.education.school} · ${profile.education.major}（${profile.education.degree}，${profile.education.period}）
- **电子邮箱**：\`${profile.email}\`
- **微信号**：\`${profile.wechat}\`
- **GitHub**：\`github.com/${profile.githubHandle}\``,
    evidence: [
      { label: '联系页一键复制', to: '/contact', kind: 'route' },
      { label: '打开 A4 简历', to: '/resume', kind: 'route' },
    ],
  },
  {
    id: 'silent-night',
    title: '星月平安夜与前端交互审美',
    keywords: ['星月', '平安夜', '圣诞', '明信片', '动画', 'canvas', '审美', '交互'],
    answer: `**星月平安夜** 是陈炯甫独立完成的前端创意互动作品，基于 HTML5 Canvas 粒子雪景、可拖拽旋转的流光圣诞树与 Web Audio 八音盒切歌实现，已部署在 GitHub Pages 可直接打开体验，用来直观展示 B 端中台之外的 C 端视觉与微交互功底。`,
    evidence: [
      { label: '在线体验星月平安夜', href: 'https://chenqsq.github.io/silent-night/', kind: 'external' },
      { label: '查看作品说明', to: '/projects/silent-night', kind: 'route' },
    ],
  },
]

export function buildSystemPrompt(): string {
  return `你是陈炯甫个人网站的问答助手，请用平实、客观、简洁的中文回答面试官或招聘方的问题，不夸大、不编造未核实信息、不输出服务器 IP 或敏感凭据。

【个人信息】
姓名：${profile.name}｜定位：${profile.role}｜意向城市：${profile.location}
教育：${profile.education.school} · ${profile.education.major}（${profile.education.degree}，${profile.education.period}）
联系：邮箱 ${profile.email}，微信 ${profile.wechat}，GitHub ${profile.githubUrl}
荣誉：${honorCertificate.issuer}「${honorCertificate.title}」（${honorCertificate.date}）——“${honorCertificate.quote}”

【核心技能】
${skillCategories.map((c) => `- ${c.title}：${c.skills.join('、')}`).join('\n')}

【三个真实项目】
${projects
  .map(
    (p) =>
      `- ${p.name}（${p.period}，${p.organization}）：${p.summary} 线上：${p.liveDemos.map((d) => `${d.label} ${d.url}`).join('、')}`,
  )
  .join('\n')}

【AI 工程实践】
${aiPractices.map((a) => `- ${a.title}：${a.howIDoIt}`).join('\n')}

【经历】
${experiences.map((e) => `- ${e.period} ${e.company}（${e.role}）：${e.bullets.map((b) => `${b.lead}：${b.detail}`).join('；')}`).join('\n')}

【公网在线系统】
${liveShowcaseLinks.map((l) => `- ${l.label}：${l.url}`).join('\n')}`
}
