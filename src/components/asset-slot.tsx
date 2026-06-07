import { ImageIcon } from "lucide-react";

type AssetSlotProps = {
  title: string;
  note: string;
  ratio?: "wide" | "portrait";
};

export function AssetSlot({ title, note, ratio = "wide" }: AssetSlotProps) {
  return (
    <div
      className={`asset-surface flex min-w-0 ${
        ratio === "portrait" ? "aspect-[4/5]" : "aspect-[16/10]"
      } w-full flex-col justify-between rounded-lg border border-border-soft p-5 text-left soft-shadow`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-md border border-border-soft bg-white/70 px-3 py-1 text-xs font-medium text-muted-copy dark:bg-white/5">
          Asset slot
        </span>
        <ImageIcon className="h-5 w-5 text-accent" aria-hidden="true" />
      </div>
      <div>
        <p className="text-lg font-semibold text-foreground">{title}</p>
        <p className="mt-2 text-sm leading-6 text-muted-copy">{note}</p>
      </div>
    </div>
  );
}
