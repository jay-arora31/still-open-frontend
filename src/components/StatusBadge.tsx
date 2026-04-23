import { cn } from "@/lib/utils";
import type { StatusLabel } from "@/api/types";

const CONFIG: Record<StatusLabel, { label: string; className: string; dot: string }> = {
  OPEN: {
    label: "Open",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
    dot: "bg-emerald-500",
  },
  LIKELY_OPEN: {
    label: "Likely Open",
    className: "bg-lime-100 text-lime-800 border-lime-200",
    dot: "bg-lime-500",
  },
  UNCERTAIN: {
    label: "Uncertain",
    className: "bg-amber-100 text-amber-800 border-amber-200",
    dot: "bg-amber-400",
  },
  LIKELY_CLOSED: {
    label: "Likely Closed",
    className: "bg-orange-100 text-orange-800 border-orange-200",
    dot: "bg-orange-500",
  },
  CLOSED: {
    label: "Closed",
    className: "bg-red-100 text-red-800 border-red-200",
    dot: "bg-red-500",
  },
};

interface Props {
  status: StatusLabel;
  className?: string;
}

export function StatusBadge({ status, className }: Props) {
  const cfg = CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        cfg.className,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
      {cfg.label}
    </span>
  );
}
