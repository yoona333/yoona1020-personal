import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { ctas, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "服务",
  description:
    "Yoona 可以合作的方向：Web3 DApp 定制开发、智能合约开发与调试、区块链前端、AI × Web3 项目原型、技术文档和学习社群咨询。",
};

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-border-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeader
            eyebrow="Services"
            title="不做夸张包装，只把能交付的 Web3 / AI × Web3 方向说清楚"
            description="这里面向 Web3 项目方、想学习 Web3 或 AI 的学生，以及招聘方。合作可以从一个小 Demo、一个合约模块、一篇项目文档或一次学习咨询开始。"
          />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 xl:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow"
          >
            <h2 className="text-xl font-semibold text-foreground">
              {service.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-copy">
              {service.text}
            </p>
            <div className="mt-5 grid gap-2">
              {service.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-md bg-surface-soft px-3 py-2 text-sm text-muted-copy"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-lg border border-border-soft bg-foreground p-6 text-background soft-shadow md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <p className="text-sm font-semibold text-background/70">
              Before cooperation
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight">
              如果你有 Web3 小项目，可以先带着目标、预算和时间聊一聊。
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-background/75">
              我会更关注项目到底要解决什么问题，而不是一上来堆技术名词。能做就讲清楚方案，暂时不适合也会讲清楚边界。
            </p>
          </div>
          <Link
            href={ctas.consult.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-white/90"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {ctas.consult.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
