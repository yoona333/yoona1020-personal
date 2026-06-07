import Link from "next/link";
import { CalendarDays, Languages, Sparkles } from "lucide-react";
import { ctas, navItems } from "@/lib/site-data";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-soft/80 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-foreground">
              Yoona
            </span>
            <span className="block truncate text-xs text-muted-copy">
              AI × Web3 Builder
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-copy transition hover:bg-surface-soft hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-lg border border-border-soft bg-surface px-3 text-sm font-medium text-muted-copy md:inline-flex"
            aria-label="语言切换预留"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            ZH / EN
          </button>
          <ThemeToggle />
          <Link
            href={ctas.consult.href}
            className="hidden h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-strong lg:inline-flex"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            {ctas.consult.label}
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
