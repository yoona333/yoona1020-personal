import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, GraduationCap, MapPin } from "lucide-react";
import { AssetSlot } from "@/components/asset-slot";
import { SectionHeader } from "@/components/section-header";
import { awards, ctas, profile, timeline } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "关于",
  description:
    "Yoona 的个人故事：从区块链技术专业，到 Web3 项目实践，再到 AI × Web3 长期方向。",
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border-soft">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-lg border border-border-soft bg-surface px-3 py-2 text-sm font-semibold text-accent-strong soft-shadow">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {profile.hometown} · {profile.location}
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              我是 {profile.name}，也叫{profile.chineseName}。这个网站会记录我怎样从区块链走向 AI × Web3。
            </h1>
            <div className="mt-6 grid gap-5 text-base leading-8 text-muted-copy">
              <p>
                刚进入大学时，我学的是区块链技术，但那时候并不知道这个专业以后能带我去哪。后来我慢慢从课程学习、班级工作、实习开发、Web3 项目实践和 AI × Web3 学习中，一点点找到自己的方向。
              </p>
              <p>
                我希望别人记住的不是一个被包装出来的人设，而是一个真实做 Web3 定制化开发的女生：写智能合约，也做前端交互；会做项目，也愿意把项目讲清楚。
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={ctas.projects.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-strong"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                {ctas.projects.label}
              </Link>
              <Link
                href={ctas.blog.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border-soft bg-surface px-5 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {ctas.blog.label}
              </Link>
            </div>
          </div>
          <AssetSlot
            ratio="portrait"
            title="About 个人照片待补充"
            note="建议使用真实生活照或工作照，不要过度商业棚拍，让页面保持亲近和可信。"
          />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <SectionHeader
          eyebrow="Growth Timeline"
          title="我不是一开始就特别确定自己要做什么"
          description="但每一个阶段，我都在把眼前的事情做好。这个时间线会成为网站最重要的个人叙事。"
        />
        <div className="grid gap-4">
          {timeline.map((item) => (
            <article
              key={`${item.year}-${item.title}`}
              className="rounded-lg border border-border-soft bg-surface p-5 soft-shadow"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <span className="inline-flex w-fit rounded-md bg-surface-soft px-3 py-1 font-mono text-sm font-semibold text-accent-strong">
                  {item.year}
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-muted-copy">
                    {item.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border-soft bg-surface/55">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Experience"
              title="实习让我意识到，技术要能解决真实问题"
              description="大二暑假进入企业实习后，我接触到真实开发工作，做过 Node.js、文件处理插件、DOCX 转 PDF 等任务。那段经历让我对“交付”有了更具体的理解。"
            />
          </div>
          <div className="grid gap-4">
            <article className="rounded-lg border border-border-soft bg-background p-6 soft-shadow">
              <GraduationCap className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                现在正在做什么
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-copy">
                我继续深入智能合约、DApp 前端、隐私计算、Chainlink VRF、EIP-7702、Uniswap 等方向，同时学习 AI Agent、AI 辅助开发和 AI × Web3 产品设计。
              </p>
            </article>
            <article className="rounded-lg border border-border-soft bg-background p-6 soft-shadow">
              <Award className="h-6 w-6 text-accent" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                未来想做什么
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-copy">
                我想建立一个长期的个人网站，沉淀项目、博客、学习笔记和内容输出，也为未来 Web3 定制开发、学习社群、课程和咨询服务留下入口。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Honors"
          title="荣誉和证书不作为人设，而作为持续学习的痕迹"
          description="这些内容可以帮助招聘方和第一次认识我的人，快速建立基础信任。"
        />
        <div className="mt-8 flex flex-wrap gap-3">
          {awards.map((award) => (
            <span
              key={award}
              className="rounded-md border border-border-soft bg-surface px-3 py-2 text-sm font-medium text-muted-copy soft-shadow"
            >
              {award}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
