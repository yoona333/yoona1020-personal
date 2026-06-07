import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink,
  GitBranch,
  Mail,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { ctas, socialLinks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "联系",
  description:
    "联系 Yoona，预约 Web3 定制开发合作、加入学习社群、查看公开平台和技术项目。",
};

function ContactIcon({ kind }: { kind: string }) {
  if (kind === "github") {
    return <GitBranch className="h-5 w-5" aria-hidden="true" />;
  }

  if (kind === "telegram") {
    return <Send className="h-5 w-5" aria-hidden="true" />;
  }

  if (kind === "mail") {
    return <Mail className="h-5 w-5" aria-hidden="true" />;
  }

  if (kind === "wechat") {
    return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
  }

  return <ExternalLink className="h-5 w-5" aria-hidden="true" />;
}

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-border-soft">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8 lg:py-20">
          <SectionHeader
            eyebrow="Contact"
            title="项目合作、学习社群、招聘沟通，都可以从这里开始"
            description="最重要的转化入口是预约合作咨询、加入学习社群和查看我的项目。真实邮箱、微信二维码和项目链接补齐后，这一页就可以作为正式联系页。"
          />
          <div className="rounded-lg border border-border-soft bg-surface p-6 soft-shadow">
            <Users className="h-6 w-6 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-foreground">
              沟通前可以准备
            </h2>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-muted-copy">
              <li>项目想解决的问题和目标用户</li>
              <li>需要合约、前端、文档还是完整 Demo</li>
              <li>期望时间、预算范围和已有资料</li>
              <li>如果是学习咨询，可以带上当前基础和困惑</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {socialLinks.map((link) => {
          const content = (
            <>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface-soft text-accent">
                <ContactIcon kind={link.kind} />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-foreground">
                  {link.label}
                </span>
                <span className="mt-1 block break-words text-sm text-muted-copy">
                  {link.handle}
                </span>
                <span className="mt-2 block text-sm leading-6 text-muted-copy">
                  {link.note}
                </span>
              </span>
            </>
          );

          if (!link.href) {
            return (
              <div
                key={link.label}
                className="flex gap-4 rounded-lg border border-dashed border-border-soft bg-surface p-5 soft-shadow"
              >
                {content}
              </div>
            );
          }

          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex gap-4 rounded-lg border border-border-soft bg-surface p-5 transition hover:border-accent soft-shadow"
            >
              {content}
            </a>
          );
        })}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href={ctas.projects.href}
            className="rounded-lg border border-border-soft bg-surface p-5 transition hover:border-accent soft-shadow"
          >
            <p className="font-semibold text-foreground">{ctas.projects.label}</p>
            <p className="mt-2 text-sm leading-6 text-muted-copy">
              先看我已经整理好的 Web3 项目方向。
            </p>
          </Link>
          <Link
            href={ctas.blog.href}
            className="rounded-lg border border-border-soft bg-surface p-5 transition hover:border-accent soft-shadow"
          >
            <p className="font-semibold text-foreground">{ctas.blog.label}</p>
            <p className="mt-2 text-sm leading-6 text-muted-copy">
              从文章和复盘理解我的学习与表达方式。
            </p>
          </Link>
          <Link
            href={ctas.community.href}
            className="rounded-lg border border-border-soft bg-surface p-5 transition hover:border-accent soft-shadow"
          >
            <p className="font-semibold text-foreground">{ctas.community.label}</p>
            <p className="mt-2 text-sm leading-6 text-muted-copy">
              面向想入门 Web3 或 AI 的学生。
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
