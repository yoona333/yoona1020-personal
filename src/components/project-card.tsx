import Link from "next/link";
import { BookOpen, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/lib/site-data";
import { AssetSlot } from "@/components/asset-slot";

const accentClasses: Record<Project["accent"], string> = {
  violet: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-200",
  teal: "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-200",
  amber: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-300/30 dark:bg-amber-300/10 dark:text-amber-100",
  rose: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200",
  sky: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-200",
  emerald:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200",
};

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const actions = [
    { label: "Demo", href: project.links.demo, icon: ExternalLink },
    { label: "GitHub", href: project.links.github, icon: GitBranch },
    { label: "Blog", href: project.links.blog, icon: BookOpen },
  ].filter((item) => item.href);

  return (
    <article className="grid w-full min-w-0 gap-6 overflow-hidden rounded-lg border border-border-soft bg-surface p-5 soft-shadow lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <AssetSlot title={project.name} note={project.assetNote} />
      <div className="flex min-w-0 flex-col">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span
            className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${accentClasses[project.accent]}`}
          >
            {project.status}
          </span>
          <span className="rounded-md border border-border-soft bg-background px-2.5 py-1 text-xs text-muted-copy">
            {project.category}
          </span>
        </div>
        <h3 className="mt-4 break-words text-2xl font-semibold leading-tight text-foreground">
          {project.name}
        </h3>
        <p className="mt-3 break-words text-sm leading-7 text-muted-copy">
          {project.summary}
        </p>
        {!compact ? (
          <p className="mt-3 break-words text-sm leading-7 text-muted-copy">
            <span className="font-semibold text-foreground">解决的问题：</span>
            {project.problem}
          </p>
        ) : null}
        <div className="mt-5 flex min-w-0 flex-wrap gap-2">
          {project.stack.slice(0, compact ? 5 : project.stack.length).map((item) => (
            <span
              key={item}
              className="break-words rounded-md bg-surface-soft px-2.5 py-1 text-xs font-medium text-muted-copy"
            >
              {item}
            </span>
          ))}
        </div>
        <ul className="mt-5 grid min-w-0 gap-2 text-sm leading-6 text-muted-copy sm:grid-cols-2">
          {project.highlights.slice(0, compact ? 4 : project.highlights.length).map((item) => (
            <li key={item} className="flex min-w-0 gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent" />
              <span className="min-w-0 break-words">{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex min-w-0 flex-wrap gap-2">
          {actions.length > 0 ? (
            actions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-soft bg-background px-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {action.label}
                </a>
              );
            })
          ) : (
            <span className="inline-flex h-10 items-center rounded-lg border border-dashed border-border-soft px-3 text-sm text-muted-copy">
              Demo / GitHub / Blog 链接待补充
            </span>
          )}
          {!compact ? null : (
            <Link
              href="/projects"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-3 text-sm font-semibold text-background transition hover:opacity-90"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              查看项目页
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
