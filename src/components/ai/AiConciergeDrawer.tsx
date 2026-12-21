import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Award,
  Check,
  RotateCcw,
  Send,
  Square,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useSiteUi, type AiDrawerTab } from '../../context/SiteUiContext'
import {
  clearByokConfig,
  compareJobDescription,
  loadByokConfig,
  saveByokConfig,
  streamAnswer,
  type ByokConfig,
  type JdComparisonResult,
} from '../../lib/ai/aiEngine'
import { presetJds, quickPrompts, type EvidenceLink } from '../../lib/ai/knowledgeBase'

type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
  evidence?: EvidenceLink[]
}

const WELCOME_MSG: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `你好，可以在这里快速查询陈炯甫的项目分工、技术选型和联系方式；或者切到「**岗位对照**」，粘贴岗位描述直接查看命中的真实项目经历。`,
  evidence: [
    { label: '氪量电商复盘', to: '/projects/keliang-shop', kind: 'route' },
    { label: '荔泉鲜生复盘', to: '/projects/lqxs-platform', kind: 'route' },
    { label: '荣誉证书原件', kind: 'honor' },
  ],
}

function renderFormattedText(text: string) {
  return text.split('\n').map((line, idx) => {
    const trimmed = line.trim()
    if (!trimmed) return <div key={idx} className="h-2" />

    const isBullet = /^[-*]\s+/.test(trimmed)
    const clean = trimmed.replace(/^[-*]\s+/, '')

    const parts = clean.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-[var(--text-primary)]">
            {part.slice(2, -2)}
          </strong>
        )
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={pIdx}
            className="mx-0.5 rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--accent)]"
          >
            {part.slice(1, -1)}
          </code>
        )
      }
      return <span key={pIdx}>{part}</span>
    })

    if (isBullet) {
      return (
        <div key={idx} className="flex gap-2 leading-6">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
          <p className="flex-1 text-[13.5px] text-[var(--text-secondary)]">{parts}</p>
        </div>
      )
    }

    return (
      <p key={idx} className="text-[13.5px] leading-6 text-[var(--text-secondary)]">
        {parts}
      </p>
    )
  })
}

export function AiConciergeDrawer() {
  const navigate = useNavigate()
  const {
    aiOpen,
    aiTab,
    pendingPrompt,
    closeAi,
    setAiTab,
    consumePendingPrompt,
    openHonorLightbox,
    showToast,
  } = useSiteUi()

  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MSG])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const endRef = useRef<HTMLDivElement | null>(null)

  const [jdText, setJdText] = useState(presetJds[0].text)
  const [jdResult, setJdResult] = useState<JdComparisonResult>(() =>
    compareJobDescription(presetJds[0].text),
  )

  const [byok, setByok] = useState<ByokConfig>(() => loadByokConfig())
  const byokActive = Boolean(byok.endpoint.trim() && byok.apiKey.trim())

  const scrollToBottom = useCallback(() => {
    window.requestAnimationFrame(() => {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    })
  }, [])

  const submitQuestion = useCallback(
    async (question: string) => {
      const trimmed = question.trim()
      if (!trimmed) return

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      const assistantId = `a-${Date.now() + 1}`
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', content: trimmed },
        { id: assistantId, role: 'assistant', content: '' },
      ])
      setInput('')
      setStreaming(true)
      scrollToBottom()

      try {
        const history = messages.map((m) => ({ role: m.role, content: m.content }))
        const res = await streamAnswer(
          trimmed,
          history,
          (partial) => {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m)),
            )
            scrollToBottom()
          },
          controller.signal,
        )
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: res.text, evidence: res.evidence } : m,
          ),
        )
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: '已中断，请重新提问或选择下方常见问题。' } : m,
            ),
          )
        }
      } finally {
        setStreaming(false)
        abortRef.current = null
      }
    },
    [messages, scrollToBottom],
  )

  useEffect(() => {
    if (aiOpen && pendingPrompt) {
      const prompt = pendingPrompt
      consumePendingPrompt()
      setAiTab('chat')
      void submitQuestion(prompt)
    }
  }, [aiOpen, pendingPrompt, consumePendingPrompt, setAiTab, submitQuestion])

  useEffect(() => () => abortRef.current?.abort(), [])

  const handleEvidenceClick = (ev: EvidenceLink) => {
    if (ev.kind === 'honor') {
      closeAi()
      openHonorLightbox()
      return
    }
    if (ev.kind === 'route' && ev.to) {
      closeAi()
      navigate(ev.to)
      return
    }
    if (ev.href) {
      window.open(ev.href, '_blank', 'noopener,noreferrer')
    }
  }

  const tabs: { id: AiDrawerTab; label: string }[] = [
    { id: 'chat', label: '项目问答' },
    { id: 'jd', label: '岗位对照' },
    { id: 'config', label: '模型设置' },
  ]

  return (
    <AnimatePresence>
      {aiOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={closeAi}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="简历与项目 AI 问答助手"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-[480px] flex-col border-l border-[var(--border-default)] bg-[var(--bg-surface)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-default)] px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    简历与项目快速问答
                  </h2>
                  <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {byokActive ? '自定义 API' : '本地知识库'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  纯静态零 Key 风险，基于真实项目资料应答
                </p>
              </div>
              <button
                type="button"
                onClick={closeAi}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="关闭问答窗口"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-3 border-b border-[var(--border-default)] bg-[var(--bg-page)] px-3 pt-2">
              {tabs.map((tab) => {
                const active = aiTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAiTab(tab.id)}
                    className={`cursor-pointer border-b-2 pb-2.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[var(--accent)] text-[var(--accent)]'
                        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* CHAT TAB */}
            {aiTab === 'chat' && (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[92%] rounded-xl px-4 py-3 ${
                          msg.role === 'user'
                            ? 'bg-[var(--accent-solid)] text-[13.5px] leading-6 text-white'
                            : 'border border-[var(--border-default)] bg-[var(--bg-page)]'
                        }`}
                      >
                        {msg.role === 'user' ? (
                          <p>{msg.content}</p>
                        ) : (
                          <div>
                            {renderFormattedText(msg.content || '正在检索…')}
                            {msg.evidence && msg.evidence.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-default)] pt-2.5">
                                {msg.evidence.map((ev) => (
                                  <button
                                    key={ev.label}
                                    type="button"
                                    onClick={() => handleEvidenceClick(ev)}
                                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                  >
                                    {ev.kind === 'honor' && <Award className="h-3 w-3" />}
                                    <span>{ev.label}</span>
                                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                <div className="border-t border-[var(--border-default)] bg-[var(--bg-page)] px-5 py-2.5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>常见问题</span>
                    {messages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          abortRef.current?.abort()
                          setStreaming(false)
                          setMessages([WELCOME_MSG])
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--accent)]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        清空
                      </button>
                    )}
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {quickPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        disabled={streaming}
                        onClick={() => void submitQuestion(p)}
                        className="shrink-0 cursor-pointer rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] disabled:opacity-50"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!streaming) void submitQuestion(input)
                  }}
                  className="flex items-center gap-2 border-t border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-3"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="输入你想了解的项目或技能问题…"
                    className="flex-1 rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {streaming ? (
                    <button
                      type="button"
                      onClick={() => abortRef.current?.abort()}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-default)] text-[var(--text-primary)]"
                      aria-label="停止生成"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[var(--accent-solid)] text-white transition-colors hover:bg-[var(--accent-solid-hover)] disabled:opacity-40"
                      aria-label="发送"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  )}
                </form>
              </>
            )}

            {/* JD COMPARISON TAB (Honest Evidence Mapping, No Fake Percentage Hype) */}
            {aiTab === 'jd' && (
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <div>
                  <p className="text-xs leading-6 text-[var(--text-secondary)]">
                    粘贴岗位描述，直接对照陈炯甫已验证的真实项目经历与技术栈（只列事实证据，不打虚高分数）。
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {presetJds.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setJdText(preset.text)
                          setJdResult(compareJobDescription(preset.text))
                        }}
                        className="cursor-pointer rounded-md border border-[var(--border-default)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={4}
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder="粘贴招聘 JD 文本…"
                    className="mt-2.5 w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] p-3 text-xs leading-6 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setJdResult(compareJobDescription(jdText))}
                    className="mt-2 w-full cursor-pointer rounded-lg bg-[var(--accent-solid)] py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-solid-hover)]"
                  >
                    提取岗位对应项目证据
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    识别到 {jdResult.matchedCount} 项直接对应的技能关键词：
                  </p>
                  {jdResult.matches.map((item) => (
                    <div
                      key={item.category}
                      className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--text-primary)]">
                          {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            closeAi()
                            navigate(`/projects/${item.slug}`)
                          }}
                          className="cursor-pointer text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          看项目详情 →
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.matchedKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[11px] text-[var(--accent)]"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">
                        {item.proofSummary}
                      </p>
                    </div>
                  ))}
                  <p className="text-[11px] leading-5 text-[var(--text-muted)]">
                    {jdResult.unmentionedNote}
                  </p>
                </div>
              </div>
            )}

            {/* CONFIG TAB */}
            {aiTab === 'config' && (
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <p className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] p-3.5 text-xs leading-6 text-[var(--text-secondary)]">
                  默认采用纯静态本地知识库检索，无需任何密钥。如需连接外部 OpenAI-Compatible 模型进行自由对话，可在下方配置（仅保存于当前浏览器会话的{' '}
                  <code className="font-mono text-[var(--accent)]">sessionStorage</code>，关闭即失效）。
                </p>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[var(--text-secondary)]">API Base URL</span>
                  <input
                    value={byok.endpoint}
                    onChange={(e) => setByok({ ...byok, endpoint: e.target.value })}
                    placeholder="https://api.openai.com/v1"
                    className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[var(--text-secondary)]">Model</span>
                  <input
                    value={byok.model}
                    onChange={(e) => setByok({ ...byok, model: e.target.value })}
                    placeholder="gpt-4o-mini / deepseek-chat"
                    className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[var(--text-secondary)]">API Key</span>
                  <input
                    type="password"
                    value={byok.apiKey}
                    onChange={(e) => setByok({ ...byok, apiKey: e.target.value })}
                    placeholder="sk-..."
                    className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-page)] px-3 py-2 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      saveByokConfig(byok)
                      showToast(byok.endpoint && byok.apiKey ? '已启用自定义模型接口' : '已切回本地知识库')
                      setAiTab('chat')
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-solid)] py-2 text-xs font-medium text-white hover:bg-[var(--accent-solid-hover)]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    保存配置
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearByokConfig()
                      setByok({ endpoint: '', apiKey: '', model: 'gpt-4o-mini' })
                      showToast('已清除自定义密钥')
                    }}
                    className="cursor-pointer rounded-lg border border-[var(--border-default)] px-4 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    清除
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
