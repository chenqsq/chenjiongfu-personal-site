import { buildSystemPrompt, knowledgeEntries, type EvidenceLink } from './knowledgeBase'

export type ByokConfig = {
  endpoint: string
  apiKey: string
  model: string
}

export type AiAnswerResult = {
  text: string
  evidence: EvidenceLink[]
  mode: 'local' | 'byok'
}

export type JdEvidenceMatch = {
  category: string
  matchedKeywords: string[]
  projectLabel: string
  slug: string
  proofSummary: string
}

export type JdComparisonResult = {
  matchedCount: number
  matches: JdEvidenceMatch[]
  unmentionedNote: string
}

const BYOK_STORAGE_KEY = 'cjf_ai_byok_config_v1'

export function loadByokConfig(): ByokConfig {
  try {
    const raw = sessionStorage.getItem(BYOK_STORAGE_KEY)
    if (!raw) return { endpoint: '', apiKey: '', model: 'gpt-4o-mini' }
    const parsed = JSON.parse(raw) as Partial<ByokConfig>
    return {
      endpoint: parsed.endpoint || '',
      apiKey: parsed.apiKey || '',
      model: parsed.model || 'gpt-4o-mini',
    }
  } catch {
    return { endpoint: '', apiKey: '', model: 'gpt-4o-mini' }
  }
}

export function saveByokConfig(config: ByokConfig): void {
  try {
    sessionStorage.setItem(BYOK_STORAGE_KEY, JSON.stringify(config))
  } catch {
    // ignore
  }
}

export function clearByokConfig(): void {
  try {
    sessionStorage.removeItem(BYOK_STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function retrieveLocalAnswer(query: string): AiAnswerResult {
  const normalized = query.trim().toLowerCase()
  if (!normalized) {
    const first = knowledgeEntries[0]
    return { text: first.answer, evidence: first.evidence, mode: 'local' }
  }

  let best = knowledgeEntries[0]
  let bestScore = -1

  for (const entry of knowledgeEntries) {
    let score = 0
    for (const kw of entry.keywords) {
      const k = kw.toLowerCase()
      if (normalized.includes(k)) {
        score += k.length >= 4 ? 5 : 3
      }
    }
    if (entry.title.toLowerCase().includes(normalized)) score += 8
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }

  if (bestScore <= 0) {
    return {
      mode: 'local',
      text: `你可以直接了解陈炯甫以下三块真实经历：

- **氪量电商（企业实习 · 线上生产）**：负责订单与退货核心链路（获 2027 年度优秀实习生），推进 Next.js 16 中台重构与低内存双机上线。
- **荔泉鲜生（核心主导 · 公网演示）**：落地 React 新经营工作台、UniApp Next 小程序、Spring Boot 文档门禁与 8 套领域 AI Skills。
- **星月平安夜（个人作品 · 在线可玩）**：Canvas 雪景与八音盒互动明信片。

点击下方快捷问题或切换到「岗位对照」，可以直接核对具体技术栈。`,
      evidence: [
        { label: '查看氪量电商', to: '/projects/keliang-shop', kind: 'route' },
        { label: '查看荔泉鲜生', to: '/projects/lqxs-platform', kind: 'route' },
        { label: '查看简历', to: '/resume', kind: 'route' },
      ],
    }
  }

  return { text: best.answer, evidence: best.evidence, mode: 'local' }
}

export async function streamAnswer(
  query: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  onChunk: (partialText: string) => void,
  signal: AbortSignal,
): Promise<AiAnswerResult> {
  const byok = loadByokConfig()
  const local = retrieveLocalAnswer(query)

  if (byok.endpoint.trim() && byok.apiKey.trim()) {
    try {
      const endpoint = byok.endpoint.trim().replace(/\/+$/, '')
      const url = endpoint.endsWith('/chat/completions') ? endpoint : `${endpoint}/chat/completions`
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${byok.apiKey.trim()}`,
        },
        signal,
        body: JSON.stringify({
          model: byok.model.trim() || 'gpt-4o-mini',
          stream: true,
          temperature: 0.35,
          messages: [
            { role: 'system', content: buildSystemPrompt() },
            ...history.slice(-6),
            { role: 'user', content: query },
          ],
        }),
      })

      if (!resp.ok || !resp.body) throw new Error(`HTTP ${resp.status}`)

      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fullText = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''
        for (const line of lines) {
          const trimmed = line.trim()
          if (!trimmed.startsWith('data:')) continue
          const payload = trimmed.slice(5).trim()
          if (payload === '[DONE]') continue
          try {
            const json = JSON.parse(payload) as {
              choices?: { delta?: { content?: string } }[]
            }
            const delta = json.choices?.[0]?.delta?.content
            if (delta) {
              fullText += delta
              onChunk(fullText)
            }
          } catch {
            // skip partial chunk
          }
        }
      }

      if (fullText.trim()) {
        return { text: fullText, evidence: local.evidence, mode: 'byok' }
      }
    } catch (error) {
      if ((error as Error)?.name === 'AbortError') throw error
    }
  }

  const chars = Array.from(local.text)
  let acc = ''
  for (let i = 0; i < chars.length; i += 5) {
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError')
    acc += chars.slice(i, i + 5).join('')
    onChunk(acc)
    await new Promise((resolve) => setTimeout(resolve, 12))
  }

  return local
}

const EVIDENCE_RULES: {
  category: string
  projectLabel: string
  slug: string
  proofSummary: string
  keywords: string[]
}[] = [
  {
    category: '前端与多端开发',
    projectLabel: '氪量电商中台 / 荔泉 React 工作台与 UniApp Next',
    slug: 'keliang-shop',
    proofSummary:
      '负责 Next.js 16 + React 19 中台渐进迁移（Vue 装修微岛解耦）、Storybook 组件开发、生产拆包零循环门禁与 UniApp 微信小程序/H5 双端体验重构。',
    keywords: [
      'react',
      'next',
      'nextjs',
      'vue',
      'typescript',
      'ts',
      'tailwind',
      'uniapp',
      '小程序',
      'h5',
      'vite',
      'storybook',
      'echarts',
      '前端',
      '中台',
      '重构',
    ],
  },
  {
    category: '后端与交易数据',
    projectLabel: '氪量电商订单退货链路 / 荔泉 Spring Boot 3.5.9',
    slug: 'keliang-shop',
    proofSummary:
      '负责订单结算、运费模板、门店自提与仅退款/退货退款状态机（获 2027 优秀实习生）；实现实时经营概览聚合接口、Flyway IPv6 扩容与 OpenAPI 文档门禁。',
    keywords: [
      'java',
      'spring',
      'springboot',
      'mybatis',
      'mysql',
      'redis',
      'flyway',
      'sql',
      '后端',
      '全栈',
      '订单',
      '支付',
      '电商',
      '售后',
      '退货',
      '权限',
      'openapi',
    ],
  },
  {
    category: '容器化与生产部署',
    projectLabel: '氪量双机低内存 OpenResty / 荔泉 Docker + Tunnel',
    slug: 'lqxs-platform',
    proofSummary:
      '落地低内存双机分离、OpenResty sendfile 图片直出与 30 天强缓存、GitHub Actions 原子发布与 .prev 秒级回滚，以及 Cloudflare Tunnel HTTP/2 公网演示。',
    keywords: [
      'docker',
      'compose',
      'nginx',
      'openresty',
      'ci/cd',
      'cicd',
      'github actions',
      'linux',
      '部署',
      '运维',
      '回滚',
      '性能',
      'https',
      'git',
    ],
  },
  {
    category: 'AI 工程化实践',
    projectLabel: '荔泉鲜生 8 套领域 Skills 与质量门禁',
    slug: 'lqxs-platform',
    proofSummary:
      '在真实 5 子仓项目中落地 8 套按需加载的 .agents/skills/ 技能规范、多 Agent 分支隔离审查、自动化文档/拆包门禁与双端实景看图闭环。',
    keywords: [
      'ai',
      'agent',
      'llm',
      'prompt',
      'skill',
      'workflow',
      '大模型',
      '智能体',
      '提效',
      '自动化',
      '工作流',
    ],
  },
]

export function compareJobDescription(jdText: string): JdComparisonResult {
  const normalized = jdText.trim().toLowerCase()
  const matches: JdEvidenceMatch[] = []
  let matchedCount = 0

  for (const rule of EVIDENCE_RULES) {
    const hits = rule.keywords.filter((kw) => normalized.includes(kw.toLowerCase()))
    if (hits.length > 0) {
      matchedCount += hits.length
      matches.push({
        category: rule.category,
        matchedKeywords: hits.slice(0, 8),
        projectLabel: rule.projectLabel,
        slug: rule.slug,
        proofSummary: rule.proofSummary,
      })
    }
  }

  return {
    matchedCount,
    matches,
    unmentionedNote:
      matches.length === 0
        ? '未检测到具体技术关键词，建议粘贴包含技术栈（如 Java、React、Vue、Docker、AI 等）的岗位描述。'
        : '以上对照均仅基于已公开验证的真实项目经历，不含虚构打分。点击右侧链接可直接核验对应项目架构与线上地址。',
  }
}
