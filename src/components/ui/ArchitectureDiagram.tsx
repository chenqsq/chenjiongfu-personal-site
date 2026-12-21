import { useState } from 'react'

type DiagramKey = 'keliang' | 'lqxs' | 'silent-night'

type DiagramTier = {
  id: string
  zone: string
  nodes: {
    id: string
    title: string
    tech: string
    note: string
  }[]
}

const DIAGRAMS: Record<DiagramKey, { title: string; subtitle: string; tiers: DiagramTier[] }> = {
  keliang: {
    title: '系统拓扑：双机低内存隔离 + 微岛渐进迁移（已脱敏）',
    subtitle: '点击下方任意模块，查看对应的技术决策与上线方案',
    tiers: [
      {
        id: 'edge',
        zone: '边缘网关层',
        nodes: [
          {
            id: 'openresty',
            title: 'OpenResty 反向代理与图片直出',
            tech: 'HTTPS 自动续签 · sendfile 30 天强缓存',
            note: '统一承载 3 个域名 HTTPS，只读挂载商品图目录通过内核 sendfile 直出静态图片，绕开 Java 堆内存占用，且不对外暴露内部监控端口。',
          },
        ],
      },
      {
        id: 'apps',
        zone: '应用服务层（应用服务器 · 4C 3.6GB 限额）',
        nodes: [
          {
            id: 'admin-react',
            title: 'Next.js 16 运营主中台',
            tech: 'React 19 · HeroUI V3 · standalone',
            note: '承接登录、权限、商品、营销、订单与售后主流程，构建包自动保留 standalone.prev 供秒级回滚。',
          },
          {
            id: 'vue-island',
            title: 'Vue 3 装修器微岛',
            tech: '独立静态托管 · 可视化装修与表单',
            note: '将历史强耦合的商城装修编辑器保留为独立轻量微岛，避免一次性推倒重写带来的交付风险。',
          },
          {
            id: 'uniapp-h5',
            title: 'UniApp 消费者商城',
            tech: 'H5 + 微信小程序双端',
            note: '覆盖首页推荐、多规格选品、领券结算、海报二维码分享、物流查询与售后申请。',
          },
        ],
      },
      {
        id: 'core',
        zone: '业务核心层',
        nodes: [
          {
            id: 'java-srv',
            title: 'KeliangShop-Service 后端服务',
            tech: 'Java 21 · Spring Boot 3.5 · 84 项功能点',
            note: '统一管理商品、营销、会员、交易履约与退货退款状态机，服务端严格校验实付金额上限与状态前置边界。',
          },
        ],
      },
      {
        id: 'data',
        zone: '数据存储层（独立数据服务器 · 白名单单向放行）',
        nodes: [
          {
            id: 'mysql',
            title: 'MySQL 8.0 低内存调优',
            tech: 'Buffer Pool 384M · 每日 03:30 压缩冷备',
            note: '按 1.7GB 内存精细裁剪参数，配合每日单事务一致性导出冷备并保留 7 天基线。',
          },
          {
            id: 'redis',
            title: 'Redis 7 缓存与会话',
            tech: '192MB 限额 · 字典与权限加速',
            note: '隔离业务 DB 编号，修复字典缓存失败锁死问题，支撑高频商品与权限读取。',
          },
        ],
      },
    ],
  },
  lqxs: {
    title: '系统拓扑：5 子仓并行演进 + AI 工程门禁与零成本公网穿透',
    subtitle: '点击下方任意模块，查看具体工程实现',
    tiers: [
      {
        id: 'ai-gov',
        zone: '研发规范与质量门禁层',
        nodes: [
          {
            id: 'skills',
            title: '8 套 .agents/skills/ 领域技能',
            tech: 'AGENTS.md · 按任务按需加载 1–3 套',
            note: '将后端、React、Vue、UniApp Next、Docker 与 UI 审查规范拆解为独立技能包，防止上下文混乱。',
          },
          {
            id: 'gates',
            title: '自动化测试与防直推门禁',
            tech: 'OpenAPI 完整性单测 · 拆包零循环 · Pre-push',
            note: '确保接口文档与代码同步、构建期拦截 React 循环拆包白屏、全仓 6 个仓库统一禁止直推主分支。',
          },
        ],
      },
      {
        id: 'tunnel',
        zone: '公网演示与边缘优化层',
        nodes: [
          {
            id: 'cf-tunnel',
            title: 'Cloudflare Tunnel + 边缘预热',
            tech: 'HTTP/2 + IPv4 · Brotli + Nginx 静态生产镜像',
            note: '避开国内宽带 UDP 限速，直接穿透静态生产镜像而非 Vite 开发服务器，配合 5 秒边缘预热脚本保障甲方流畅访问。',
          },
        ],
      },
      {
        id: 'clients',
        zone: '多端应用层',
        nodes: [
          {
            id: 'react-wb',
            title: 'React 新经营工作台',
            tech: 'shadcn/ui · ECharts 6 · Storybook',
            note: '组件库驱动开发，接入实时经营概览与待办直达，与现网 Vue 3 后台平滑并行。',
          },
          {
            id: 'uniapp-next',
            title: 'UniApp Next 顾客端',
            tech: 'Vue 3 CLI · TS · Vite 5 · Wot UI',
            note: '全分包架构，H5 桌面端自动锁定 430px 手机画幅居中展示，统一同源媒体路径防裂图。',
          },
        ],
      },
      {
        id: 'backend',
        zone: '服务端与数据层',
        nodes: [
          {
            id: 'lqxs-srv',
            title: 'lqxs-server 后端单体',
            tech: 'Java 21 · Spring Boot 3.5.9 · IPv6 兼容',
            note: '支撑从化鲜荔自营旗舰店商品、交易、会员与经营统计，全模块客户端 IP 字段扩容至 varchar(64)。',
          },
          {
            id: 'flyway',
            title: 'MySQL 8 + Redis 6 + Flyway 11.7',
            tech: '开发增量迁移与生产基线严格分离',
            note: '所有库表变更均走可追溯版本脚本，支持 Docker Desktop 一键初始化干净环境。',
          },
        ],
      },
    ],
  },
  'silent-night': {
    title: '实现结构：零后端静态 Canvas 粒子与音画交互',
    subtitle: '点击查看渲染与交互细节',
    tiers: [
      {
        id: 'scene',
        zone: '前端渲染与交互层',
        nodes: [
          {
            id: 'canvas',
            title: '分层雪景与旋转粒子圣诞树',
            tech: 'HTML5 Canvas · 60fps 流畅渲染',
            note: '结合极光夜空、雪山林线与可拖拽旋转的粒子圣诞树，兼顾视觉氛围与移动端帧率。',
          },
          {
            id: 'audio',
            title: 'Web Audio 八音盒与极简控制坞',
            tech: '切歌 · 流星雨 · 星愿互动',
            note: '底部仅保留 5 枚克制控件，将绝大部分视口留给画面本身。',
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
    <div className="surface-card rounded-xl p-5 md:p-6">
      <div className="border-b border-[var(--border-default)] pb-4">
        <h3 className="text-base font-semibold text-[var(--text-primary)] md:text-lg">
          {config.title}
        </h3>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">{config.subtitle}</p>
      </div>

      <div className="mt-5 space-y-4">
        {config.tiers.map((tier, idx) => (
          <div key={tier.id}>
            <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">{tier.zone}</p>
            <div
              className="grid gap-2.5"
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
                    className={`cursor-pointer rounded-lg border p-3.5 text-left transition-colors ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-default)] bg-[var(--bg-page)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-sm font-medium text-[var(--text-primary)]">{node.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {node.tech}
                    </p>
                  </button>
                )
              })}
            </div>
            {idx < config.tiers.length - 1 && (
              <div className="mx-auto my-2 h-3.5 w-[1px] bg-[var(--border-strong)]" />
            )}
          </div>
        ))}
      </div>

      {activeNode && (
        <div className="mt-5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {activeNode.title}
            <span className="ml-2 font-mono text-xs font-normal text-[var(--accent)]">
              {activeNode.tech}
            </span>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeNode.note}
          </p>
        </div>
      )}
    </div>
  )
}
