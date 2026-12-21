import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { honorCertificate, profile } from '../content/site'
import { useSiteUi } from '../context/SiteUiContext'

const HABITS = [
  {
    title: '以真实上线和源码为准，不交“纸面完成”',
    detail:
      '后端改接口必须同步更新 OpenAPI 注解并通过完整性单测；前端改页面必须在手机和桌面两种宽度截屏看实效；涉及订单和商品必须跑通单规格、多规格与完整状态流转。',
  },
  {
    title: '架构选型务实，尊重资源与交付边界',
    detail:
      '在氪量电商没有为了追求“纯 React”强行重做强耦合的装修器，而是用 Next.js 16 承接常规业务 + Vue 微岛托管装修器；在低内存双机上用 OpenResty sendfile 给后端减负。',
  },
  {
    title: '用规则和工具管好 AI，而不是盲信 AI',
    detail:
      '在荔泉鲜生把研发规范拆成 8 套独立领域 Skills，配合 pre-push 防直推钩子和拆包零循环门禁，让 AI 既能显著提效，又不会破坏既有线上稳定基线。',
  },
]

export default function AboutPage() {
  const { openHonorLightbox } = useSiteUi()

  return (
    <div className="mx-auto w-full max-w-[820px] px-5 py-12 md:px-8 md:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
        关于我
      </h1>

      <div className="mt-6 space-y-5 text-[15px] leading-8 text-[var(--text-secondary)]">
        <p>
          我是 <strong className="font-semibold text-[var(--text-primary)]">{profile.name}</strong>
          ，就读于 {profile.education.school}（{profile.education.major}，{profile.education.degree}
          ），目前正在广州和深圳寻找全栈开发或 AI 应用开发相关岗位。
        </p>
        <p>
          从学习开发开始，我就不习惯只停留在单个 Demo 或局部页面里。实际商业项目从来都是前后相连的：页面上少传一个参数、缓存里锁死一次字典、数据库字段长度没兼容 IPv6、打包时引入一个循环依赖，线上都会立刻出问题。因此我从 Java 21 / Spring Boot 后端、React / Vue / UniApp 多端，一直摸透到了 Docker 容器编排和 OpenResty 生产发布。
        </p>
        <p>
          在广州氪量数据科技有限公司实习期间，我主要负责订单流程与退货处理等核心环节，也在团队中推进了 Next.js 16 中台迁移与低内存双机运维，最终获得了公司颁发的
          <button
            type="button"
            onClick={openHonorLightbox}
            className="mx-1 cursor-pointer font-medium text-[var(--accent)] hover:underline"
          >
            「{honorCertificate.title}」荣誉证书
          </button>
          。
        </p>
        <p>
          同时，在主导「荔泉鲜生」5 子仓演进的过程中，我把 AI 辅助研发总结成了一套可落地的工程方法——按领域拆分 Skills、加自动化文档与拆包门禁、坚持真实环境闭环验收。希望接下来能加入一支务实、重视工程质量的团队，一起把真正有用的产品做扎实。
        </p>
      </div>

      <section className="mt-12 border-t border-[var(--border-default)] pt-10">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">我的几个工程习惯</h2>
        <div className="mt-6 space-y-6">
          {HABITS.map((h, idx) => (
            <div key={h.title} className="surface-card rounded-xl p-5">
              <span className="font-mono text-xs font-medium text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                {h.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{h.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-solid)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-solid-hover)]"
        >
          <span>看代表项目</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/resume"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
        >
          <span>阅读简历</span>
        </Link>
      </div>
    </div>
  )
}
