import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Camera,
  Layers3,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  WalletCards,
} from "lucide-react";
import { HeroGlobe } from "@/components/hero-globe";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import {
  blogCategories,
  ctas,
  heroTags,
  profile,
  projects,
  services,
  stats,
  timeline,
} from "@/lib/site-data";

const capabilityCards = [
  {
    icon: WalletCards,
    title: "智能合约",
    text: "NFT、拍卖、VRF 随机数、EIP-7702 代付、Uniswap、FHE 盲拍等项目实践。",
  },
  {
    icon: Layers3,
    title: "区块链前端",
    text: "用 Next.js、React、TypeScript、Wagmi、Ethers / Viem 把链上能力做成可操作界面。",
  },
  {
    icon: Sparkles,
    title: "AI × Web3",
    text: "把 AI 工具、智能体、自动化流程放进学习、开发、文档和真实交付。",
  },
];

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border-soft bg-[#fdfbff]">
        <div className="pointer-events-none absolute inset-0 [background:linear-gradient(120deg,rgba(124,58,237,0.08),transparent_34rem),linear-gradient(270deg,rgba(20,184,166,0.08),transparent_28rem)]" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-12">
          <div className="float-in max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-lg border border-border-soft bg-white/80 px-3 py-2 text-sm font-semibold text-accent-strong soft-shadow">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {profile.headline}
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-[1.12] text-foreground sm:text-5xl lg:text-6xl">
              Yoona，正在把 Web3 项目和 AI 工作流做成真实交付。
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-muted-copy">
              {profile.intro}
            </p>
            <p className="mt-5 max-w-xl border-l-2 border-accent pl-4 text-base leading-8 text-foreground">
              {profile.belief}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ctas.consult.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition hover:opacity-90"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {ctas.consult.label}
              </Link>
              <Link
                href={ctas.projects.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border-soft bg-white px-4 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                {ctas.projects.label}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {heroTags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border-soft bg-white/70 px-3 py-1.5 text-sm font-medium text-muted-copy"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className="asset-surface relative min-h-[420px] overflow-hidden rounded-lg border border-border-soft bg-surface p-5 soft-shadow lg:h-[560px]">
              <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                <span className="rounded-md border border-border-soft bg-white/70 px-3 py-1 text-xs font-medium text-muted-copy">
                  Real photo slot
                </span>
                <Camera className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-2xl font-semibold text-foreground">
                  Yoona 真实照片待补充
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-copy">
                  这里会放真实生活照或工作照，保留亲近感，不用假人像，也不做过度商业包装。
                </p>
              </div>
            </div>
            <div className="grid gap-3 rounded-lg border border-border-soft bg-white/80 p-4 soft-shadow sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted-copy">来自</p>
                <p className="mt-1 font-semibold text-foreground">
                  {profile.hometown}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-copy">专业</p>
                <p className="mt-1 font-semibold text-foreground">
                  区块链技术
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-copy">方向</p>
                <p className="mt-1 font-semibold text-foreground">
                  AI × Web3
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border-soft bg-surface p-5 soft-shadow"
          >
            <p className="text-2xl font-semibold text-foreground">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-muted-copy">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-border-soft bg-surface/55">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Featured Projects"
              title="精选项目先看这里"
              description="首批项目会优先展示隐私计算、账户抽象、链上随机数和 DEX 实践。真实截图和链接补齐后可以直接上线。"
            />
            <Link
              href="/projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border-soft bg-background px-4 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              <Layers3 className="h-4 w-4" aria-hidden="true" />
              全部项目
            </Link>
          </div>
          <div className="mt-10 grid gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#080610] text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/8 px-3 py-2 text-sm font-semibold text-violet-100">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              AI × Web3 Project Network
            </p>
            <h2 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl">
              让 globe 变成项目网络，而不是抢走首屏的人设。
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-violet-100/70">
              这些节点对应我正在整理的方向：隐私计算、账户抽象、链上随机数、DEX、AI Agent。它是技术信号，不是模板装饰。
            </p>
            <div className="mt-6 grid gap-3">
              {projects.slice(0, 4).map((project) => (
                <div
                  key={project.slug}
                  className="rounded-lg border border-white/10 bg-white/6 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-white">
                    {project.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-violet-100/62">
                    {project.category}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <HeroGlobe />
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <SectionHeader
          eyebrow="Story"
          title="从不确定，到慢慢把方向做出来"
          description="成长故事是这个网站的重要叙事线。它要让招聘方、项目方和学生都能看到：我的能力不是包装出来的，是一点点做出来的。"
        />
        <div className="grid gap-4">
          {timeline.slice(0, 4).map((item) => (
            <article
              key={`${item.year}-${item.title}`}
              className="rounded-lg border border-border-soft bg-surface p-5 soft-shadow"
            >
              <p className="font-mono text-sm text-accent-strong">{item.year}</p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-muted-copy">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="我希望别人快速记住：一个真实做项目的 Web3 技术女生"
          description="不是只写技术名词，而是把每个项目解决的问题、我负责的部分、以及它能服务什么业务讲清楚。"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {capabilityCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow"
              >
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-copy">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border-soft bg-surface/55">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Services"
            title="可以合作的方向"
            description="服务入口不会写得像机构官网。它更像一个清楚的合作菜单：我能做什么、适合什么场景、你可以先找我聊什么。"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <article
                key={service.title}
                className="rounded-lg border border-border-soft bg-background p-5 soft-shadow"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-copy">
                  {service.text}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-surface-soft px-2.5 py-1 text-xs font-medium text-muted-copy"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <SectionHeader
            eyebrow="Blog"
            title="把复杂技术写成真实的人可以读懂的内容"
            description="博客第一版先按栏目搭好，后面可以逐步把项目复盘、学习笔记、口播稿和教程沉淀进来。"
          />
          <Link
            href={ctas.blog.href}
            className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition hover:opacity-90"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {ctas.blog.label}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {blogCategories.slice(0, 4).map((category) => (
            <article
              key={category.title}
              className="rounded-lg border border-border-soft bg-surface p-5 soft-shadow"
            >
              <h3 className="font-semibold text-foreground">{category.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-copy">
                {category.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-lg border border-border-soft bg-foreground p-6 text-background soft-shadow md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="text-sm font-semibold text-background/70">
              Work / Community
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">
              想做 Web3 小项目，或想从零学 AI × Web3，可以先从一次聊天开始。
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-background/75">
              项目方可以带着需求来，学生可以带着困惑来。这个网站会持续记录我真实做过的项目，也会慢慢成为学习社群和合作咨询的入口。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              href={ctas.consult.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              {ctas.consult.label}
            </Link>
            <Link
              href={ctas.community.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              {ctas.community.label}
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              联系方式
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
