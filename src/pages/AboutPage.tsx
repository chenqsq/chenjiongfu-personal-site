import { ArrowRight, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

import { honorCertificate, profile } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollChoreography } from '../hooks/useScrollChoreography'

const PRINCIPLES = [
  {
    index: '01',
    title: '源码唯一真理，拒绝纸面交付',
    detail:
      '不管是接口文档、数据库迁移还是前端交互，一切以真实运行环境和源码契约为唯一准绳。写完接口必须过 OpenAPI 文档门禁，改完页面必须看 390px 与 1440px 实景截图，涉及订单与商品必须跑通多规格与多状态机真写闭环。',
  },
  {
    index: '02',
    title: '用 AI 放大工程纪律，而不是放大混乱',
    detail:
      'AI 时代写代码越来越快，但真正稀缺的是“驾驭复杂度并守住生产底线”的人。我把开发、审查、测试、容器运维拆成 8 套按需加载的领域 AI Skills，让 AI 在明确契约、Worktree 隔离与自动化门禁中稳定输出。',
  },
  {
    index: '03',
    title: '务实架构权衡胜过追逐概念',
    detail:
      '在氪量电商没有盲目推倒重来，而是用 Next.js 16 主壳渐进替代、将强耦合装修器隔离为 Vue 微岛；在 1.7GB 内存数据机与 3.6GB 应用机上通过 OpenResty sendfile 与 .prev 快照实现稳定上线——好的架构永远服务于业务约束。',
  },
  {
    index: '04',
    title: '审美克制与性能敬畏同等重要',
    detail:
      '高级感来自秩序、留白、字重层级与精准物理阻尼，而不是堆砌渐变和失控特效。我把复杂动效与性能优化放在同一优先级，坚持 GPU 合成属性、路由按需分包与零循环依赖守卫。',
  },
]

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = useReducedMotion()
  const { openAi, openHonorLightbox } = useSiteUi()

  useScrollChoreography(rootRef, reducedMotion)

  return (
    <div ref={rootRef} className="editorial-frame py-14 md:py-20">
      <section className="grid gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <p className="eyebrow-mono">ABOUT · ENGINEERING PHILOSOPHY</p>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#F2F0EB] md:text-6xl">
            用真实上线的系统，回答一切关于能力的追问。
          </h1>
        </div>
        <p className="text-sm leading-8 text-[#96A0B2] md:text-base">
          我是{profile.name}，就读于{profile.education.school}（{profile.education.major}，{profile.education.degree}），目前聚焦于广州 / 深圳的 AI 应用全栈与全栈工程岗位。比起包装简历标签，我更相信把系统真刀真枪地做到公网可访问、经得起压测与复盘。
        </p>
      </section>

      {/* Narrative + Profile Facts */}
      <section className="grid gap-10 border-b border-white/[0.08] py-14 lg:grid-cols-[0.62fr_0.38fr]">
        <div data-reveal className="space-y-6 text-sm leading-8 text-[#C5CCD8] md:text-[15px]">
          <p>
            很多人会问：为什么在专科阶段就同时深入 Java 21 / Spring Boot 3.5、Python FastAPI、React 19 / Next.js 16、UniApp 小程序、Docker 双机低内存运维和 AI Agent 工作流？答案很简单——<strong className="text-[#F2F0EB]">真实业务从来不会按“前端只管画图、后端只管接口”的课本边界来出题。</strong>
          </p>
          <p>
            在广州氪量数据科技有限公司实习期间，我直接切入最考验严谨度的订单流程与退货退款核心环节，一边对齐后端状态机与实付金额边界，一边推进 Next.js 16 运营中台交互重构、C 端商城体验优化和双机低内存 OpenResty 生产发布，最终获公司授予「{honorCertificate.title}」荣誉称号。
          </p>
          <p>
            在主导荔泉鲜生 5 子仓现代化演进时，我进一步把单兵全栈能力升级为<strong className="text-[#F2F0EB]">可复用的 AI-Native 工程体系</strong>：围绕多仓协作痛点沉淀了 8 套领域 Skills、自动化文档与拆包零循环门禁、以及基于 Cloudflare Tunnel 的零成本公网甲方验收链路。
          </p>
          <p>
            我希望加入一支同样看重工程质量、产品审美与 AI 提效落地的广深团队，直接承担从 0 到 1 或复杂旧系统重构的硬骨头任务。
          </p>
        </div>

        <aside data-reveal className="hairline-box h-fit rounded-2xl p-6">
          <p className="eyebrow-mono mb-4">SNAPSHOT</p>
          <dl className="divide-y divide-white/[0.08] text-xs">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#687385]">核心定位</dt>
              <dd className="text-right font-medium text-[#F2F0EB]">{profile.title}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#687385]">意向城市</dt>
              <dd className="text-right font-medium text-[#F2F0EB]">{profile.location}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#687385]">毕业院校</dt>
              <dd className="text-right text-[#F2F0EB]">{profile.education.school}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#687385]">专业学历</dt>
              <dd className="text-right text-[#C5CCD8]">
                {profile.education.major} · {profile.education.degree}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#687385]">企业表彰</dt>
              <dd className="text-right">
                <button
                  type="button"
                  onClick={openHonorLightbox}
                  className="cursor-pointer font-medium text-[#D4A46A] hover:underline"
                >
                  氪量 2027 优秀实习生 ↗
                </button>
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A46A] px-5 py-2.5 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-[#E7BE8A]"
            >
              <span>查看真实作品集</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => openAi({ tab: 'chat', prompt: '30 秒总结陈炯甫的 AI 与全栈核心竞争力' })}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/14 px-5 py-2.5 text-xs text-[#F2F0EB] transition-colors hover:border-[#D4A46A]/60"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4A46A]" />
              <span>听 AI 30 秒介绍我</span>
            </button>
          </div>
        </aside>
      </section>

      {/* 4 Engineering Principles */}
      <section className="pt-14">
        <p data-reveal className="eyebrow-mono">FOUR NON-NEGOTIABLE STANDARDS</p>
        <h2 data-reveal className="mt-3 font-serif text-3xl font-semibold text-[#F2F0EB] md:text-4xl">
          我在每一个项目中坚持的四条工程准则
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <article key={p.index} data-reveal className="hairline-box rounded-2xl p-6 md:p-7">
              <span className="font-mono text-xs text-[#D4A46A]">{p.index}</span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#F2F0EB]">{p.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#96A0B2]">{p.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
