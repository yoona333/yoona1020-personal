import Link from "next/link";
import {
  ExternalLink,
  GitBranch,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { navItems, profile, socialLinks } from "@/lib/site-data";

function SocialIcon({ kind }: { kind: string }) {
  if (kind === "github") {
    return <GitBranch className="h-4 w-4" aria-hidden="true" />;
  }

  if (kind === "telegram") {
    return <Send className="h-4 w-4" aria-hidden="true" />;
  }

  if (kind === "mail") {
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  }

  if (kind === "wechat") {
    return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
  }

  return <ExternalLink className="h-4 w-4" aria-hidden="true" />;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border-soft bg-surface/80">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-foreground text-background">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-foreground">
                {profile.name} · {profile.chineseName}
              </p>
              <p className="text-sm text-muted-copy">{profile.headline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-copy">
            这里不是一个包装出来的作品集，而是我真实做过、学过、踩过坑的记录。
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-foreground">栏目</p>
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-1 text-sm text-muted-copy transition hover:bg-surface-soft hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-foreground">公开平台</p>
          <div className="grid gap-2">
            {socialLinks.slice(0, 4).map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-border-soft bg-background/70 px-3 py-2 text-sm transition hover:border-accent hover:text-accent"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <SocialIcon kind={link.kind} />
                  <span className="truncate">{link.label}</span>
                </span>
                <span className="truncate text-muted-copy">{link.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border-soft px-4 py-5 text-center text-xs text-muted-copy">
        © 2026 Yoona. Built for AI × Web3 stories, projects, and real delivery.
      </div>
    </footer>
  );
}
