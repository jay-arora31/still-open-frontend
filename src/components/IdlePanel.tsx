import { Clock, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { RecentSearch } from "@/hooks/useRecentSearches";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";

// ─── How it works ───────────────────────────────────────────────────────────

const STEPS = [
  {
    n: "1",
    title: "Search",
    desc: "Type the restaurant name and city.",
  },
  {
    n: "2",
    title: "We check the reviews",
    desc: "Live Google Maps reviews + web sources, analysed in seconds.",
  },
  {
    n: "3",
    title: "You get a verdict",
    desc: "Open, likely open, uncertain, or closed — with the evidence behind it.",
  },
];

function HowItWorks() {
  return (
    <motion.div variants={fadeUp} initial="initial" animate="animate">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        How it works
      </p>
      <div className="flex flex-col gap-0">
        {STEPS.map((step, i) => (
          <div key={step.n} className="flex gap-4">
            {/* Step number + connecting line */}
            <div className="flex flex-col items-center">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {step.n}
              </div>
              {i < STEPS.length - 1 && (
                <div className="mt-1 mb-1 w-px flex-1 bg-border/60" />
              )}
            </div>
            {/* Text */}
            <div className="pb-5 min-w-0">
              <p className="text-sm font-semibold text-foreground leading-tight">
                {step.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Recent searches ─────────────────────────────────────────────────────────

interface RecentProps {
  recents: RecentSearch[];
  onSelect: (name: string, city: string) => void;
  onRemove: (idx: number) => void;
  onClearAll: () => void;
}

function RecentSearches({ recents, onSelect, onRemove, onClearAll }: RecentProps) {
  if (!recents.length) return null;

  return (
    <motion.div variants={fadeUp} initial="initial" animate="animate">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-muted-foreground/50" />
          Recent
        </p>
        <button
          onClick={onClearAll}
          className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors"
        >
          Clear all
        </button>
      </div>
      <motion.ul
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="flex flex-col gap-1"
      >
        {recents.map((r, i) => (
          <motion.li
            key={`${r.name}-${r.city}-${r.ts}`}
            variants={staggerItem}
            className="group flex items-center gap-2"
          >
            <button
              onClick={() => onSelect(r.name, r.city)}
              className="flex flex-1 items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-medium text-foreground/80">
                {r.name}
                <span className="mx-1.5 text-muted-foreground/50">·</span>
                <span className="text-muted-foreground">{r.city}</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground/30 opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 flex-shrink-0 text-muted-foreground/30 opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
              onClick={() => onRemove(i)}
              aria-label={`Remove ${r.name} from recents`}
            >
              <X className="h-3 w-3" />
            </Button>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

// ─── Combined idle panel ──────────────────────────────────────────────────────

interface Props {
  recents: RecentSearch[];
  onSelect: (name: string, city: string) => void;
  onRemove: (idx: number) => void;
  onClearAll: () => void;
}

export function IdlePanel({ recents, onSelect, onRemove, onClearAll }: Props) {
  const hasRecents = recents.length > 0;

  return (
    <div className="mt-10 flex flex-col gap-8">
      {hasRecents && (
        <>
          <RecentSearches
            recents={recents}
            onSelect={onSelect}
            onRemove={onRemove}
            onClearAll={onClearAll}
          />
          <Separator />
        </>
      )}
      <HowItWorks />
    </div>
  );
}
