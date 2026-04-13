export type Profile = {
  name: string
  title: string
  location: string
  summary: string
  availability: string
  focus: string[]
}

export type Project = {
  name: string
  role: string
  description: string
  outcome: string
  stack: string[]
  highlight: string
}

export type Experience = {
  period: string
  title: string
  company: string
  summary: string
}

export type SkillGroup = {
  label: string
  items: string[]
}

export type ContactLink = {
  label: string
  value: string
  href: string
}

export const profile: Profile = {
  name: '陈炯甫',
  title: '前端 / 全栈开发者',
  location: '中国 · 福建',
  summary:
    '这是一套为个人作品展示与求职准备的网站骨架。当前阶段先把结构、部署链路、复杂动画接口与性能约束搭稳，后续会逐步接入真实项目、简历和 Figma 视觉稿。',
  availability: '开放中高级前端与偏全栈岗位机会',
  focus: ['Vue 生态', '工程化', '复杂交互', '产品型前端'],
}

export const projects: Project[] = [
  {
    name: '荔泉鲜生业务后台',
    role: '前端 / 联调 / 文档体系重构',
    description: '覆盖后台、小程序、联调文档与业务管理链路，处理从页面结构到接口串联的落地工作。',
    outcome: '形成统一文档主线和可持续交付的工程习惯。',
    stack: ['Vue', 'TypeScript', 'VitePress', 'Node.js'],
    highlight: '复杂业务系统的接手、梳理与重构能力。',
  },
  {
    name: '个人作品站',
    role: '信息架构 / 动效架构 / GitHub Pages',
    description: '面向求职与展示场景的个人网站骨架，强调复杂动画与性能并行设计。',
    outcome: '建立后续 Figma 设计接入和持续迭代的基础。',
    stack: ['Vue 3', 'GSAP', 'UnoCSS', 'GitHub Pages'],
    highlight: '把视觉表现、动画体验与部署约束前置进工程结构。',
  },
  {
    name: '待补真实项目',
    role: '占位',
    description: '这里将替换为后续补充的实际项目，包括角色、结果与链接。',
    outcome: '为后续内容录入预留数据结构。',
    stack: ['TBD'],
    highlight: '当前阶段先打骨架，不把内容写死进页面。',
  },
]

export const experiences: Experience[] = [
  {
    period: '当前阶段',
    title: '个人作品体系搭建',
    company: '自驱项目',
    summary: '先完成可部署骨架、复杂动画约束和内容模型，再接真实内容与视觉稿。',
  },
  {
    period: '近期',
    title: '业务后台与文档重构',
    company: '项目协作',
    summary: '围绕后台、小程序、数据库、规则文档与联调手册做系统化整理。',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    label: '前端',
    items: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'UnoCSS', 'GSAP'],
  },
  {
    label: '工程化',
    items: ['GitHub Actions', 'Git', '文档体系设计', '构建与部署'],
  },
  {
    label: '协作',
    items: ['需求拆解', '联调排障', '信息架构', 'PRD 输出'],
  },
]

export const contactLinks: ContactLink[] = [
  {
    label: 'GitHub',
    value: 'chenqsq',
    href: 'https://github.com/chenqsq',
  },
  {
    label: 'Email',
    value: '待补充',
    href: 'mailto:hello@example.com',
  },
  {
    label: '微信 / 社媒',
    value: '后续补充',
    href: '#',
  },
]
