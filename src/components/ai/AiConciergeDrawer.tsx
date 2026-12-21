import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Award,
  Check,
  Cpu,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Square,
  Target,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useSiteUi, type AiDrawerTab } from '../../context/SiteUiContext'
import {
  analyzeJobDescription,
  clearByokConfig,
  loadByokConfig,
  saveByokConfig,
  streamAnswer,
  type ByokConfig,
  type JdAnalysisResult,
} from '../../lib/ai/aiEngine'
import { presetJds, quickPrompts, type EvidenceLink } from '../../lib/ai/knowledgeBase'

type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
  evidence?: EvidenceLink[]
  mode?: 'local' | 'byok'
}

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  mode: 'local',
  content: `你好，我是 **陈炯甫的 AI 工程分身**。

你可以向我追问他在 **氪量电商（84 项功能与订单退货核心链路）**、**荔泉鲜生（5 子仓与 8 套 AI Skills）**、**Python FastAPI AI 学习平台** 中的任何架构决策与落地细节；也可以直接切到上方 **「JD 岗位匹配」**，粘贴你的岗位描述获取实时能力命中报告。`,
  evidence: [
    { label: '氪量电商复盘', to: '/projects/keliang-shop', kind: 'route' },
    { label: '荔泉鲜生复盘', to: '/projects/lqxs-platform', kind: 'route' },
    { label: '优秀实习生原件', kind: 'honor' },
  ],
}

function renderFormattedText(text: string) {
  const lines = text.split('\n')
  return lines.map((line, idx) => {
    const trimmed = line.trim()
    if (!trimmed) return <div key={idx} className="h-2" />

    const isQuote = trimmed.startsWith('>')
    const isBullet = /^[-*]\s+/.test(trimmed)
    const isOrdered = /^\d+\.\s+/.test(trimmed)
    const clean = trimmed.replace(/^>\s*/, '').replace(/^[-*]\s+/, '')

    const tokens = clean.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={pIdx} className="font-semibold text-[#F2F0EB]">
            {part.slice(2, -2)}
          </strong>
        )
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={pIdx}
            className="mx-0.5 rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[11.5px] text-[#E7BE8A]"
          >
            {part.slice(1, -1)}
          </code>
        )
      }
      return <span key={pIdx}>{part}</span>
    })

    if (isQuote) {
      return (
        <blockquote
          key={idx}
          className="my-1.5 border-l-2 border-[#D4A46A]/60 pl-3 text-[13px] italic leading-6 text-[#C5CCD8]"
        >
          {tokens}
        </blockquote>
      )
    }

    if (isBullet) {
      return (
        <div key={idx} className="flex gap-2 leading-6">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A46A]" />
          <p className="flex-1 text-[13px] text-[#C5CCD8]">{tokens}</p>
        </div>
      )
    }

    if (isOrdered) {
      return (
        <p key={idx} className="text-[13px] leading-6 text-[#C5CCD8]">
          {tokens}
        </p>
      )
    }

    return (
      <p key={idx} className="text-[13px] leading-6 text-[#C5CCD8]">
        {tokens}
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

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const scrollEndRef = useRef<HTMLDivElement | null>(null)

  const [jdText, setJdText] = useState(presetJds[0].text)
  const [jdResult, setJdResult] = useState<JdAnalysisResult | null>(() =>
    analyzeJobDescription(presetJds[0].text),
  )

  const [byok, setByok] = useState<ByokConfig>(() => loadByokConfig())
  const byokActive = Boolean(byok.endpoint.trim() && byok.apiKey.trim())

  const scrollToBottom = useCallback(() => {
    window.requestAnimationFrame(() => {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    })
  }, [])

  const submitQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim()
      if (!trimmed) return

      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: trimmed,
      }
      const assistantId = `a-${Date.now() + 1}`

      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: 'assistant', content: '' },
      ])
      setInput('')
      setStreaming(true)
      scrollToBottom()

      try {
        const history = messages.map((m) => ({ role: m.role, content: m.content }))
        const result = await streamAnswer(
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
            m.id === assistantId
              ? { ...m, content: result.text, evidence: result.evidence, mode: result.mode }
              : m,
          ),
        )
      } catch (error) {
        if ((error as Error)?.name !== 'AbortError') {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: '生成被中断，请重试或点击下方快捷问题。' }
                : m,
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

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const handleEvidenceClick = (item: EvidenceLink) => {
    if (item.kind === 'honor') {
      closeAi()
      openHonorLightbox()
      return
    }
    if (item.kind === 'route' && item.to) {
      closeAi()
      navigate(item.to)
      return
    }
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
    }
  }

  const tabs: { id: AiDrawerTab; label: string; icon: typeof Sparkles }[] = [
    { id: 'chat', label: '对话分身', icon: Sparkles },
    { id: 'jd', label: 'JD 匹配', icon: Target },
    { id: 'config', label: '模型接入', icon: SlidersHorizontal },
  ]

  return (
    <AnimatePresence>
      {aiOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeAi}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="陈炯甫 AI 工程分身与岗位匹配工作台"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-[540px] flex-col border-l border-white/[0.1] bg-[#0B0E14] shadow-[-24px_0_80px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4A46A]/40 bg-[#D4A46A]/12 text-[#D4A46A]">
                  <Cpu className="h-4 w-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif text-sm font-semibold text-[#F2F0EB]">
                      陈炯甫 · AI 工程分身
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                      {byokActive ? 'BYOK SSE' : '离线引擎在线'}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] text-[#687385]">
                    ZERO-KEY STATIC AI · VERIFIED PORTFOLIO KNOWLEDGE
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeAi}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[#96A0B2] transition-colors hover:border-white/25 hover:text-[#F2F0EB]"
                aria-label="关闭 AI 助手"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="grid grid-cols-3 gap-1 border-b border-white/[0.08] bg-[#0E1219] p-1.5">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const active = aiTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAiTab(tab.id)}
                    className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
                      active ? 'text-[#F2F0EB]' : 'text-[#96A0B2] hover:text-[#F2F0EB]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="ai-drawer-tab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-[#D4A46A]/35 bg-[#171D27]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 text-[#D4A46A]" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* CHAT MODE */}
            {aiTab === 'chat' && (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-4 py-3 ${
                          msg.role === 'user'
                            ? 'border border-[#D4A46A]/35 bg-[#D4A46A]/14 text-[13px] leading-6 text-[#F2F0EB]'
                            : 'border border-white/[0.08] bg-[#11151C]'
                        }`}
                      >
                        {msg.role === 'user' ? (
                          <p>{msg.content}</p>
                        ) : (
                          <div>
                            {renderFormattedText(msg.content || '正在检索工程档案…')}
                            {msg.evidence && msg.evidence.length > 0 && (
                              <div className="mt-3.5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-3">
                                {msg.evidence.map((ev) => (
                                  <button
                                    key={ev.label}
                                    type="button"
                                    onClick={() => handleEvidenceClick(ev)}
                                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4A46A]/30 bg-[#D4A46A]/[0.07] px-2.5 py-1 text-[11px] text-[#E7BE8A] transition-colors hover:border-[#D4A46A] hover:bg-[#D4A46A]/16"
                                  >
                                    {ev.kind === 'honor' && <Award className="h-3 w-3" />}
                                    <span>{ev.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={scrollEndRef} />
                </div>

                {/* Quick prompts */}
                <div className="border-t border-white/[0.08] bg-[#0D1118] px-5 pt-3 pb-2">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#687385]">
                      INTERVIEWER QUICK PROMPTS
                    </span>
                    {messages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          abortRef.current?.abort()
                          setStreaming(false)
                          setMessages([INITIAL_ASSISTANT_MESSAGE])
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] text-[#96A0B2] hover:text-[#D4A46A]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        重置会话
                      </button>
                    )}
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1.5">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={streaming}
                        onClick={() => void submitQuestion(prompt)}
                        className="shrink-0 cursor-pointer rounded-full border border-white/[0.09] bg-[#141922] px-3 py-1.5 text-[11.5px] text-[#96A0B2] transition-colors hover:border-[#D4A46A]/45 hover:text-[#F2F0EB] disabled:opacity-45"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!streaming) void submitQuestion(input)
                  }}
                  className="flex items-center gap-2 border-t border-white/[0.08] bg-[#0B0E14] px-5 py-3.5"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="输入面试官追问，如“讲讲氪量双机低内存优化”…"
                    className="flex-1 rounded-xl border border-white/[0.1] bg-[#11151C] px-3.5 py-2.5 text-sm text-[#F2F0EB] placeholder-[#687385] focus:border-[#D4A46A]/60 focus:outline-none"
                  />
                  {streaming ? (
                    <button
                      type="button"
                      onClick={() => abortRef.current?.abort()}
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#171D27] text-[#F2F0EB] hover:border-[#D4A46A]"
                      aria-label="停止生成"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#D4A46A] text-[#090B0E] transition-colors hover:bg-[#E7BE8A] disabled:opacity-40"
                      aria-label="发送问题"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  )}
                </form>
              </>
            )}

            {/* JD MATCHER MODE */}
            {aiTab === 'jd' && (
              <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
                <div>
                  <p className="eyebrow-mono">JOB DESCRIPTION DIAGNOSTIC</p>
                  <p className="mt-1.5 text-xs leading-6 text-[#96A0B2]">
                    粘贴贵司招聘 JD 或点击下方典型岗位，实时核对陈炯甫在全栈、AI 工程、交易与运维 4 大维度的真实证据命中情况。
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {presetJds.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setJdText(preset.text)
                          setJdResult(analyzeJobDescription(preset.text))
                        }}
                        className="cursor-pointer rounded-full border border-white/12 bg-[#141922] px-3 py-1 text-[11px] text-[#96A0B2] transition-colors hover:border-[#D4A46A]/55 hover:text-[#F2F0EB]"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={4}
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder="粘贴岗位职责或任职要求…"
                    className="mt-3 w-full rounded-xl border border-white/[0.1] bg-[#11151C] p-3 text-xs leading-6 text-[#F2F0EB] placeholder-[#687385] focus:border-[#D4A46A]/60 focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setJdResult(analyzeJobDescription(jdText))}
                    className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4A46A] py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
                  >
                    <Target className="h-3.5 w-3.5" />
                    立即生成匹配度诊断报告
                  </button>
                </div>

                {jdResult && (
                  <div className="space-y-4 rounded-2xl border border-white/[0.09] bg-[#11151C] p-4">
                    <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4A46A]">
                          MATCH SCORE
                        </p>
                        <p className="mt-1 font-serif text-sm font-semibold text-[#F2F0EB]">
                          {jdResult.verdict}
                        </p>
                      </div>
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4A46A]/45 bg-[#D4A46A]/10 font-display text-2xl font-bold text-[#E7BE8A] tabular-nums-strict">
                        {jdResult.overallScore}%
                      </div>
                    </div>

                    <div className="text-xs leading-6 text-[#C5CCD8]">
                      {renderFormattedText(jdResult.summary)}
                    </div>

                    <div className="space-y-3">
                      {jdResult.dimensions.map((dim) => (
                        <div key={dim.label} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[#F2F0EB]">{dim.label}</span>
                            <span className="font-mono text-[#D4A46A] tabular-nums-strict">
                              {dim.score}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#D4A46A]/70 to-[#E7BE8A]"
                              style={{ width: `${dim.score}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#687385]">
                            <span className="truncate">实证：{dim.evidenceProject}</span>
                            <button
                              type="button"
                              onClick={() => {
                                closeAi()
                                navigate(`/projects/${dim.slug}`)
                              }}
                              className="shrink-0 cursor-pointer font-mono text-[#D4A46A] hover:underline"
                            >
                              看证据 →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {jdResult.matchedSkills.length > 0 && (
                      <div className="border-t border-white/[0.08] pt-3">
                        <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-[#687385]">
                          DIRECT KEYWORD HITS
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {jdResult.matchedSkills.map((sk) => (
                            <span
                              key={sk}
                              className="rounded-md border border-[#D4A46A]/25 bg-[#D4A46A]/[0.08] px-2 py-0.5 font-mono text-[10px] text-[#E7BE8A]"
                            >
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="border-t border-white/[0.08] pt-3">
                      <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-[#687385]">
                        SUGGESTED FOLLOW-UP IN INTERVIEW
                      </p>
                      <div className="grid gap-1.5">
                        {jdResult.recommendedQuestions.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => {
                              setAiTab('chat')
                              void submitQuestion(q)
                            }}
                            className="cursor-pointer rounded-lg border border-white/[0.07] bg-[#0D1118] px-3 py-2 text-left text-[11.5px] leading-5 text-[#96A0B2] transition-colors hover:border-[#D4A46A]/40 hover:text-[#F2F0EB]"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BYOK CONFIG MODE */}
            {aiTab === 'config' && (
              <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
                <div className="rounded-2xl border border-white/[0.09] bg-[#11151C] p-4">
                  <p className="eyebrow-mono">HYBRID STATIC ARCHITECTURE</p>
                  <p className="mt-2 text-xs leading-6 text-[#96A0B2]">
                    本站点托管于 GitHub Pages 纯静态公网，默认内置<strong className="text-[#F2F0EB]">零 Key 离线结构化推理引擎</strong>，确保任何访客 100% 稳定可用且绝不泄露任何私密 API Key。
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#96A0B2]">
                    如希望体验真实大语言模型自由对话，可在下方填入任意 OpenAI-Compatible 接口地址与 Key（仅保存在当前浏览器 <code className="text-[#E7BE8A]">sessionStorage</code>，刷新关闭即销毁，绝不写入仓库或发送给第三方）。
                  </p>
                </div>

                <div className="space-y-3.5">
                  <label className="block">
                    <span className="font-mono text-[11px] text-[#96A0B2]">
                      API Base URL（OpenAI Compatible）
                    </span>
                    <input
                      value={byok.endpoint}
                      onChange={(e) => setByok({ ...byok, endpoint: e.target.value })}
                      placeholder="https://api.openai.com/v1"
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#11151C] px-3.5 py-2.5 font-mono text-xs text-[#F2F0EB] placeholder-[#687385] focus:border-[#D4A46A]/60 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[11px] text-[#96A0B2]">Model Name</span>
                    <input
                      value={byok.model}
                      onChange={(e) => setByok({ ...byok, model: e.target.value })}
                      placeholder="gpt-4o-mini / deepseek-chat / qwen-plus"
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#11151C] px-3.5 py-2.5 font-mono text-xs text-[#F2F0EB] placeholder-[#687385] focus:border-[#D4A46A]/60 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="font-mono text-[11px] text-[#96A0B2]">
                      API Key（仅存当前会话内存）
                    </span>
                    <input
                      type="password"
                      value={byok.apiKey}
                      onChange={(e) => setByok({ ...byok, apiKey: e.target.value })}
                      placeholder="sk-..."
                      className="mt-1.5 w-full rounded-xl border border-white/[0.1] bg-[#11151C] px-3.5 py-2.5 font-mono text-xs text-[#F2F0EB] placeholder-[#687385] focus:border-[#D4A46A]/60 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      saveByokConfig(byok)
                      showToast(
                        byok.endpoint && byok.apiKey
                          ? '已启用自定义实时大模型接口（仅当前会话生效）'
                          : '配置已保存，将继续使用内置离线引擎',
                      )
                      setAiTab('chat')
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#D4A46A] py-2.5 text-xs font-semibold text-[#090B0E] hover:bg-[#E7BE8A]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    保存并返回对话
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearByokConfig()
                      setByok({ endpoint: '', apiKey: '', model: 'gpt-4o-mini' })
                      showToast('已清除自定义密钥，切回内置离线引擎')
                    }}
                    className="cursor-pointer rounded-xl border border-white/12 px-4 py-2.5 text-xs text-[#96A0B2] hover:border-white/25 hover:text-[#F2F0EB]"
                  >
                    清除配置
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
