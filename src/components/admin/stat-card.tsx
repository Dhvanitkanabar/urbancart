import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatTone = "brand" | "neutral" | "warning" | "success" | "danger" | "info";

const toneStyles: Record<StatTone, string> = {
  brand: "bg-brand-soft text-brand-strong",
  neutral: "bg-surface text-muted",
  warning: "bg-[#fef9c2] text-[#874b00]",
  success: "bg-[#dcfce7] text-[#016630]",
  danger: "bg-[#fee2e2] text-[#991b1b]",
  info: "bg-[#dbeafe] text-[#1447e6]",
};

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "neutral",
  className,
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon: LucideIcon;
  tone?: StatTone;
  className?: string;
}) {
  return (
    <article className={cn("surface-card animate-fade-up p-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow text-[0.625rem]">{label}</p>
          <p className="mt-3 truncate text-2xl font-bold tracking-tight text-ink">{value}</p>
        </div>
        <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", toneStyles[tone])}>
          <Icon size={17} />
        </span>
      </div>
      {detail && <p className="mt-3 text-xs leading-4 text-muted">{detail}</p>}
    </article>
  );
}
