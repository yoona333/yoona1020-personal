import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, PenLine } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { blogCategories, ctas, projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "博客",
  description:
    "Yoona 的技术博客栏目，包含 Web3 项目复盘、智能合约学习、AI × Web3 观察、AI 工具、小白科普和个人成长。",
};

export default function BlogPage() {
  return (
    <div>
      <section className="border-b border-border-soft">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8 lg:py-20">
          <SectionHeader
            eyebrow="Blog"
            title="把 Web3 和 AI 讲得更像一个真实的人可以听懂"
            description="博客第一版先作为栏目页上线，后续把项目复盘、学习笔记、口播稿和教程逐步变成文章。"
          />
          <div className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow">
            <PenLine className="h-6 w-6 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-foreground">
              首批文章建议
            </h2>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted-copy">
              {projects.slice(0, 4).map((project) => (
                <li key={project.slug} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent" />
                  <span>{project.name} 项目复盘</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {blogCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow"
            >
              <BookOpen className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold text-foreground">
                {category.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-copy">
                {category.text}
              </p>
              <div className="mt-5 grid gap-2">
                {category.examples.map((example) => (
                  <div
                    key={example}
                    className="rounded-md bg-surface-soft px-3 py-2 text-sm text-muted-copy"
                  >
                    {example}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow md:flex md:items-center md:justify-between md:gap-6">
          <div>
            <p className="text-sm font-semibold text-accent-strong">
              Content pipeline
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">
              博客会从项目和学习记录里自然长出来
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-copy">
              先不用把页面写成“文章很多”的样子。等真实文章补齐后，这里可以扩展成文章列表、分类筛选和详情页。
            </p>
          </div>
          <Link
            href={ctas.projects.href}
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition hover:opacity-90 md:mt-0"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            从项目开始看
          </Link>
        </div>
      </section>
    </div>
  );
}
