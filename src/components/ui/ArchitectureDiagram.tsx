import { useState } from 'react'

type DiagramKey = 'keliang' | 'lqxs' | 'ai-core' | 'silent-night'

type DiagramTier = {
  id: string
  zone: string
  nodes: {
    id: string
    title: string
    tech: string
    note: string
    accent?: boolean
  }[]
}

const DIAGRAMS: Record<DiagramKey, { title: string; subtitle: string; tiers: DiagramTier[] }> = {
  keliang: {
    title: '双机低内存生产拓扑 × 微岛渐进迁移架构（脱敏）',
    subtitle: '应用与数据物理隔离 · OpenResty sendfile 图片直出 · .prev 秒级原子回滚',
    tiers: [
      {
        id: 'edge',
        zone: '01 · EDGE & TLS GATEWAY',
        nodes: [
          {
            id: 'openresty',
            title: 'OpenResty 边缘网关',
            tech: 'HTTPS 自动续签 · sendfile 30天强缓存',
            note: '统一终结 3 域名 TLS 流量，只读挂载商品图目录通过内核 sendfile 直出图片，绕开 Java 堆内存开销，不暴露内部监控端点。',
            accent: true,
          },
        ],
      },
      {
        id: 'apps',
        zone: '02 · APPLICATION HOST (4C / 3.6GB 限额编排)',
        nodes: [
          {
            id: 'admin-react',
            title: 'Next.js 16 运营主中台',
            tech: 'React 19 · HeroUI V3 · standalone',
            note: '接管登录、权限、商品、营销、订单与售后主流程，构建产物自动保留 standalone.prev 支持一键回滚。',
          },
          {
            id: 'vue-island',
            title: 'Vue 3 装修器微岛',
            tech: '静态托管 · 表单与商城装修器',
            note: '将历史重度耦合的可视化拖拽装修器解耦为轻量微岛，避免全盘重写风险。',
          },
          {
            id: 'uniapp-h5',
            title: 'UniApp 消费者商城',
            tech: 'H5 + 微信小程序双端',
            note: '覆盖首页推荐、多规格 SKU、领券结算、海报二维码分享、物流与售后进度查询。',
          },
        ],
      },
      {
        id: 'core',
        zone: '03 · CORE COMMERCE ENGINE',
        nodes: [
          {
            id: 'java-srv',
            title: 'KeliangShop-Service',
            tech: 'Java 21 · Spring Boot 3.5 · 84 功能点',
            note: '集中承载商品/营销/会员/交易/履约与退货退款状态机，严格校验实付金额上限与状态流转边界。',
            accent: true,
          },
        ],
      },
      {
        id: 'data',
        zone: '04 · ISOLATED DATA HOST (安全组白名单单向放行)',
        nodes: [
          {
            id: 'mysql',
            title: 'MySQL 8.0 低内存调优',
            tech: 'Buffer Pool 384M · 每日 03:30 压缩冷备',
            note: '关闭非必需性能开销，采用单事务一致性导出每日冷备并保留 7 天滚动基线。',
          },
          {
            id: 'redis',
            title: 'Redis 7 缓存与会话',
            tech: '192MB 限额 · 字典与登录态加速',
            note: '隔离业务 DB 编号，修复字典缓存失败锁死隐患，支撑高并发商品与权限查询。',
          },
        ],
      },
    ],
  },
  lqxs: {
    title: '5 子仓全链路架构 × AI-Native 工程治理闭环（脱敏）',
    subtitle: 'Docker Compose Watch · Cloudflare Tunnel HTTP/2 零成本穿透 · 8 套领域 Skills',
    tiers: [
      {
        id: 'ai-gov',
        zone: '01 · AI-NATIVE GOVERNANCE & QUALITY GATES',
        nodes: [
          {
            id: 'skills',
            title: '8 套 .agents/skills/ 领域路由',
            tech: 'AGENTS.md · 按需加载 1–3 Skill',
            note: '将后端、React、Vue、UniApp Next、Docker 与 UI 审查规范模块化，防止上下文漂移，落实多规格多状态矩阵真实验收。',
            accent: true,
          },
          {
            id: 'gates',
            title: '自动化质量与防直推门禁',
            tech: 'ApiDocCompletenessTest · Zero-Cycle Guard · Pre-push',
            note: '强制源码与 Knife4j OpenAPI 注解同步、构建期阻断 React 循环拆包白屏、全仓 6 库统一禁止直推主分支。',
          },
        ],
      },
      {
        id: 'tunnel',
        zone: '02 · ZERO-COST PUBLIC PREVIEW (CLOUDFLARE ZERO TRUST)',
        nodes: [
          {
            id: 'cf-tunnel',
            title: 'Cloudflare Tunnel + 边缘预热',
            tech: 'HTTP/2 + IPv4 · Brotli + Gzip',
            note: '绕开国内 UDP/QUIC 限速，穿透静态 Nginx 生产镜像（非 Dev Server），配合 5 秒边缘预热实现稳定公网甲方验收。',
          },
        ],
      },
      {
        id: 'clients',
        zone: '03 · PARALLEL MODERNIZATION CLIENTS',
        nodes: [
          {
            id: 'react-wb',
            title: 'React 新经营工作台',
            tech: 'shadcn/ui · ECharts 6 · Motion · Storybook',
            note: '独立组件库驱动开发，接入实时经营概览接口与待办直达，与现网 Vue 3 后台平滑并行。',
          },
          {
            id: 'uniapp-next',
            title: 'UniApp Next 顾客端',
            tech: 'Vue 3 CLI · TS · Vite 5 · Wot UI',
            note: '全分包架构，桌面端 H5 锁定 430px 手机画幅居中防跑偏，统一同源媒体路径防裂图。',
          },
        ],
      },
      {
        id: 'backend',
        zone: '04 · MONOLITHIC CORE & DUAL-TRACK MIGRATION',
        nodes: [
          {
            id: 'lqxs-srv',
            title: 'lqxs-server (9 启用业务模块)',
            tech: 'Java 21 · Spring Boot 3.5.9 · IPv6 兼容',
            note: '完整支撑从化鲜荔自营旗舰店商品、交易、会员与经营统计，全模块客户端 IP 扩容至 varchar(64)。',
            accent: true,
          },
          {
            id: 'flyway',
            title: 'MySQL 8 + Redis 6 + Flyway 11.7',
            tech: 'dev 增量 / prod 基线严格隔离',
            note: '所有库表演进均经版本化迁移脚本可追溯执行，严禁跨环境混用生产基线与开发迁移。',
          },
        ],
      },
    ],
  },
  'ai-core': {
    title: 'AI-Native 团队协作底座 × FastAPI 全栈应用架构',
    subtitle: '多 Agent Worktree 隔离审查 · Python 3.12 + FastAPI 六大业务域',
    tiers: [
      {
        id: 'collab',
        zone: '01 · MULTI-AGENT ORCHESTRATION (ai-team-core)',
        nodes: [
          {
            id: 'roles',
            title: '三层文档与角色入口',
            tech: '任务派发视角 · 技术架构视角 · 运维 Runbook',
            note: '明确需求下发、知识桥接与故障恢复路径，让多 Agent 协作可追踪、可交接、可重建。',
            accent: true,
          },
          {
            id: 'review',
            title: '独立 Diff 审查与写集归属',
            tech: 'Worktree 隔离 · 候选态交付验收',
            note: '共享契约与迁移文件唯一负责人制，子代理产出必须经独立审查与真实门禁验证后方可整合。',
          },
        ],
      },
      {
        id: 'fastapi',
        zone: '02 · AI LEARNING PLATFORM (PYTHON FULL-STACK)',
        nodes: [
          {
            id: 'routes',
            title: 'FastAPI 六大核心路由域',
            tech: 'startup / diagnostics / learning / ingestion / knowledge / ops',
            note: '统一响应包络与全局异常处理，解耦知识摄取、学情诊断、知识库检索与平台运维能力。',
            accent: true,
          },
          {
            id: 'pg',
            title: 'PostgreSQL + Alembic 迁移',
            tech: 'Docker Compose 一键编排 + 独立产品前端',
            note: '构建比赛版最小主链基础表，支持版本化 Schema 迁移与前后端独立迭代。',
          },
        ],
      },
    ],
  },
  'silent-night': {
    title: '星月平安夜 · 轻量零后端交互渲染架构',
    subtitle: '60fps Canvas 粒子系统 · Web Audio 音效编排 · GitHub Pages 静态极速直出',
    tiers: [
      {
        id: 'scene',
        zone: 'INTERACTIVE RENDER PIPELINE',
        nodes: [
          {
            id: 'canvas',
            title: '分层雪景与旋转粒子圣诞树',
            tech: 'HTML5 Canvas · 自适应粒子密度',
            note: '极光背景、星月光影、可控拖拽旋转粒子树与前景互动角色协同渲染，保证 60fps 流畅帧率。',
            accent: true,
          },
          {
            id: 'audio',
            title: 'Web Audio 八音盒与控制坞',
            tech: '切歌 · 流星雨 · 星愿弹窗 · 截图留存',
            note: '克制的底部毛玻璃悬浮交互坞，把超过 90% 的画面空间让渡给沉浸冬夜视觉体验。',
          },
        ],
      },
    ],
  },
}

export function ArchitectureDiagram({ diagramKey }: { diagramKey: DiagramKey }) {
  const config = DIAGRAMS[diagramKey]
  const allNodes = config.tiers.flatMap((t) => t.nodes)
  const [activeId, setActiveId] = useState(allNodes[0]?.id ?? '')
  const activeNode = allNodes.find((n) => n.id === activeId) ?? allNodes[0]

  return (
    <div className="hairline-box rounded-2xl p-5 md:p-7">
      <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 md:flex-row md:items-end">
        <div>
          <p className="eyebrow-mono">SYSTEM ARCHITECTURE BLUEPRINT</p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#F2F0EB] md:text-2xl">
            {config.title}
          </h3>
          <p className="mt-1 text-xs text-[#96A0B2]">{config.subtitle}</p>
        </div>
        <span className="font-mono text-[11px] text-[#687385]">点击任意架构节点查看设计权衡</span>
      </div>

      <div className="mt-6 grid gap-5">
        {config.tiers.map((tier, tierIdx) => (
          <div key={tier.id} className="relative">
            <p className="mb-2.5 font-mono text-[10px] tracking-[0.22em] text-[#687385]">
              {tier.zone}
            </p>
            <div
              className="grid gap-3"
              style={{
                gridTemplateColumns: `repeat(${Math.min(tier.nodes.length, 3)}, minmax(0, 1fr))`,
              }}
            >
              {tier.nodes.map((node) => {
                const selected = node.id === activeId
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`group cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 ${
                      selected
                        ? 'border-[#D4A46A]/65 bg-[#D4A46A]/[0.09] shadow-[0_0_0_1px_rgba(212,164,106,0.2)]'
                        : node.accent
                          ? 'border-white/[0.14] bg-[#141A23] hover:border-[#D4A46A]/40'
                          : 'border-white/[0.08] bg-[#10141B] hover:border-white/[0.2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-sm font-semibold text-[#F2F0EB]">
                        {node.title}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          selected ? 'bg-[#D4A46A]' : 'bg-white/20 group-hover:bg-[#D4A46A]/60'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#96A0B2]">
                      {node.tech}
                    </p>
                  </button>
                )
              })}
            </div>
            {tierIdx < config.tiers.length - 1 && (
              <div className="mx-auto my-2 h-4 w-[1px] bg-gradient-to-b from-[#D4A46A]/50 to-white/10" />
            )}
          </div>
        ))}
      </div>

      {activeNode && (
        <div className="mt-6 rounded-xl border border-[#D4A46A]/25 bg-[#0C1017] p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-serif text-sm font-semibold text-[#F2F0EB]">
              节点解析 · {activeNode.title}
            </span>
            <span className="font-mono text-[11px] text-[#D4A46A]">{activeNode.tech}</span>
          </div>
          <p className="mt-2.5 text-sm leading-7 text-[#96A0B2]">{activeNode.note}</p>
        </div>
      )}
    </div>
  )
}
