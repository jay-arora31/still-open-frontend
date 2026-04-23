import { ExternalLink } from "lucide-react";
import type { EvidenceItem as EvidenceItemType } from "@/api/types";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// Background tint per signal — no side borders (impeccable rule)
const SIGNAL_BG: Record<string, string> = {
  positive: "bg-emerald-50 border-emerald-100/80",
  negative: "bg-red-50 border-red-100/80",
  neutral: "bg-muted/50 border-border/50",
  closure_hint: "bg-orange-50 border-orange-200/60",
};

const SIGNAL_PILL: Record<string, string> = {
  positive: "bg-emerald-100 text-emerald-800",
  negative: "bg-red-100 text-red-800",
  neutral: "bg-muted text-muted-foreground",
  closure_hint: "bg-orange-100 text-orange-800",
};

const SOURCE_LABEL: Record<string, string> = {
  google_places: "Google Places",
  google_maps_serp: "Google Maps",
  web: "Web",
};

const SOURCE_TOOLTIP: Record<string, string> = {
  google_places: "Review from the official Google Places API",
  google_maps_serp: "Review pulled from Google Maps via SerpAPI",
  web: "Snippet from organic web search results",
};

function relativeDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const diffDays = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 86_400_000,
  );
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (diffDays === 0) return "Today";
  if (diffDays < 7) return rtf.format(-diffDays, "day");
  if (diffDays < 30) return rtf.format(-Math.floor(diffDays / 7), "week");
  if (diffDays < 365) return rtf.format(-Math.floor(diffDays / 30), "month");
  return rtf.format(-Math.floor(diffDays / 365), "year");
}

interface Props {
  item: EvidenceItemType;
}

export function EvidenceItem({ item }: Props) {
  const relDate = relativeDate(item.date);
  const bg = SIGNAL_BG[item.signal] ?? SIGNAL_BG.neutral;
  const pill = SIGNAL_PILL[item.signal] ?? SIGNAL_PILL.neutral;

  return (
    <div className={cn("rounded-lg border p-3.5 text-sm", bg)}>
      {/* Meta row */}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Tooltip>
          <TooltipTrigger className="cursor-default">
            <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-medium text-foreground/70 ring-1 ring-border/40">
              {SOURCE_LABEL[item.source] ?? item.source}
            </span>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-xs">
            {SOURCE_TOOLTIP[item.source] ?? item.source}
          </TooltipContent>
        </Tooltip>

        {relDate && (
          <span className="text-xs text-muted-foreground">{relDate}</span>
        )}

        <div className="ml-auto flex items-center gap-1.5">
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium capitalize", pill)}>
            {item.signal.replace("_", " ")}
          </span>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-primary transition-colors"
              aria-label="Open source"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="line-clamp-4 leading-relaxed text-foreground/75">
        {item.snippet}
      </p>
    </div>
  );
}
