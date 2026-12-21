import {
  buildSystemPrompt,
  knowledgeEntries,
  type EvidenceLink,
} from './knowledgeBase'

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

export type JdDimensionScore = {
  label: string
  score: number
  matchedKeywords: string[]
  evidenceProject: string
  slug: string
}

export type JdAnalysisResult = {
  overallScore: number
  verdict: string
  summary: string
  dimensions: JdDimensionScore[]
  matchedSkills: string[]
  recommendedQuestions: string[]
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
    // ignore storage errors in private browsing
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
    const fallback = knowledgeEntries[0]
    return { text: fallback.answer, evidence: fallback.evidence, mode: 'local' }
  }

  let bestEntry = knowledgeEntries[0]
  let bestScore = -1

  for (const entry of knowledgeEntries) {
    let score = 0
    for (const kw of entry.keywords) {
      const k = kw.toLowerCase()
      if (normalized.includes(k)) {
        score += k.length >= 4 ? 5 : 3
      }
    }
    if (entry.title.toLowerCase().includes(normalized)) {
      score += 8
    }
    if (score > bestScore) {
      bestScore = score
      bestEntry = entry
    }
  }

  if (bestScore <= 0) {
    return {
      mode: 'local',
      text: `我结合陈炯甫的公开工程档案，为你快速定位最相关的核心能力：

- **全栈交付**：已交付 **氪量电商（4 子仓 · 84 功能点 · 生产公网在线）** 与 **荔泉鲜生（5 子仓 · 27+ PR · Tunnel 公网演示）**，技术栈覆盖 \`Java 21 / Spring Boot 3.5\`、\`Python FastAPI\`、\`React 19 / Next.js 16\`、\`Vue 3\` 与 \`UniApp\`。
- **AI 工程化**：落地 **8 套 \`.agents/skills/\` 领域技能包**、自动化文档与拆包零循环门禁、多 Agent 协作规范与本站点内置 AI 交互。
- **官方背书**：广州氪量数据科技有限公司 **「2027年度优秀实习生」**（订单与退货核心链路）。

你可以尝试点击下方快捷问题，或切换到「**JD 岗位匹配**」直接粘贴岗位要求进行精准评估。`,
      evidence: [
        { label: '查看氪量电商复盘', to: '/projects/keliang-shop', kind: 'route' },
        { label: '查看荔泉鲜生复盘', to: '/projects/lqxs-platform', kind: 'route' },
        { label: '查看完整结构化简历', to: '/resume', kind: 'route' },
      ],
    }
  }

  return {
    text: bestEntry.answer,
    evidence: bestEntry.evidence,
    mode: 'local',
  }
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
          temperature: 0.4,
          messages: [
            { role: 'system', content: buildSystemPrompt() },
            ...history.slice(-6),
            { role: 'user', content: query },
          ],
        }),
      })

      if (!resp.ok || !resp.body) {
        throw new Error(`HTTP ${resp.status}`)
      }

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
            // ignore partial SSE chunks
          }
        }
      }

      if (fullText.trim()) {
        return { text: fullText, evidence: local.evidence, mode: 'byok' }
      }
    } catch (error) {
      if ((error as Error)?.name === 'AbortError') {
        throw error
      }
      // Gracefully fall back to deterministic local engine
    }
  }

  // Smooth token-by-token streaming from verified local engine
  const chars = Array.from(local.text)
  let acc = ''
  const step = 4
  for (let i = 0; i < chars.length; i += step) {
    if (signal.aborted) {
      throw new DOMException('Aborted', 'AbortError')
    }
    acc += chars.slice(i, i + step).join('')
    onChunk(acc)
    await new Promise((resolve) => setTimeout(resolve, 14))
  }

  return local
}

const JD_DIMENSIONS: {
  label: string
  evidenceProject: string
  slug: string
  keywords: string[]
}[] = [
  {
    label: '现代前端与多端体验',
    evidenceProject: '氪量电商 Next.js 16 中台 / 荔泉 React 工作台 & UniApp',
    slug: 'keliang-shop',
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
      'gsap',
      'motion',
      'storybook',
      'echarts',
      '前端',
      '中台',
      '组件',
    ],
  },
  {
    label: 'AI 工程化与智能应用',
    evidenceProject: '荔泉 8 套 AI Skills / ai-team-core / FastAPI AI 平台',
    slug: 'ai-engineering',
    keywords: [
      'ai',
      'llm',
      'agent',
      'prompt',
      'rag',
      'skill',
      'workflow',
      '大模型',
      '人工智能',
      '智能体',
      'python',
      'fastapi',
      '自动化',
      '提效',
    ],
  },
  {
    label: '服务端交易与数据架构',
    evidenceProject: '氪量电商订单退货状态机 / 荔泉 Spring Boot 3.5.9',
    slug: 'keliang-shop',
    keywords: [
      'java',
      'spring',
      'springboot',
      'mybatis',
      'mysql',
      'postgresql',
      'postgres',
      'redis',
      'flyway',
      'alembic',
      'sql',
      '后端',
      '全栈',
      '订单',
      '支付',
      '电商',
      '售后',
      '退货',
      '权限',
      'rbac',
      'openapi',
    ],
  },
  {
    label: '容器化、部署与质量门禁',
    evidenceProject: '双机低内存 OpenResty / Docker Watch / Cloudflare Tunnel',
    slug: 'lqxs-platform',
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
      '优化',
      'https',
      'git',
      '测试',
      '门禁',
      '架构',
    ],
  },
]

export function analyzeJobDescription(jdText: string): JdAnalysisResult {
  const normalized = jdText.trim().toLowerCase()
  const matchedAll = new Set<string>()

  const dimensions: JdDimensionScore[] = JD_DIMENSIONS.map((dim) => {
    const hits = dim.keywords.filter((kw) => normalized.includes(kw.toLowerCase()))
    hits.forEach((h) => matchedAll.add(h.toUpperCase()))

    // Base score reflects verified baseline competence; boosted strongly by direct JD keyword alignment
    const rawScore = hits.length === 0 ? 74 : Math.min(98, 78 + hits.length * 5)
    return {
      label: dim.label,
      score: rawScore,
      matchedKeywords: hits.slice(0, 6),
      evidenceProject: dim.evidenceProject,
      slug: dim.slug,
    }
  })

  const weighted = dimensions.reduce((sum, d) => sum + d.score, 0) / dimensions.length
  const bonus = Math.min(4, Math.floor(matchedAll.size / 4))
  const overallScore = Math.min(98, Math.round(weighted + bonus))

  let verdict = '高匹配 · 强烈建议进入技术一面'
  if (overallScore < 82) {
    verdict = '良好匹配 · 具备扎实全栈迁移与 AI 快速上手能力'
  } else if (overallScore >= 92) {
    verdict = '极高匹配 · 核心实战栈与岗位要求高度重合'
  }

  const topDims = [...dimensions].sort((a, b) => b.score - a.score).slice(0, 2)
  const summary = `根据你输入的岗位描述，共识别出 **${matchedAll.size} 项直接技术契合点**。陈炯甫在「${topDims[0].label}（${topDims[0].score}%）」与「${topDims[1].label}（${topDims[1].score}%）」表现尤为突出，且均有线上可点击验证的生产系统与官方优秀实习生背书支撑。`

  const recommendedQuestions = [
    '结合该岗位业务，请讲讲你在氪量电商订单与退货链路中如何设计状态机校验与异常回滚？',
    '你们在荔泉鲜生落地 8 套 AI 领域 Skills 时，如何避免 AI 修改引入隐性回归与拆包循环依赖？',
    '如果加入我们团队接手既有复杂系统，你会如何借鉴“React 主壳 + 微岛渐进迁移”思路控制风险？',
  ]

  return {
    overallScore,
    verdict,
    summary,
    dimensions,
    matchedSkills: Array.from(matchedAll).slice(0, 14),
    recommendedQuestions,
  }
}
