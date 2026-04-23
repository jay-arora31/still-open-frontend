import { AlertTriangle, Calendar, Copy, MessageSquare, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Prediction, StatusLabel } from "@/api/types";
import { Card, CardContent } from "@/components/ui/card";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { EvidenceList } from "./EvidenceList";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Status display — the hero of the result
const STATUS_CONFIG: Record<
  StatusLabel,
  { label: string; color: string; dot: string; barColor: string }
> = {
  OPEN: {
    label: "Open",
    color: "text-emerald-700",
    dot: "bg-emerald-500",
    barColor: "bg-emerald-500",
  },
  LIKELY_OPEN: {
    label: "Likely open",
    color: "text-lime-700",
    dot: "bg-lime-500",
    barColor: "bg-lime-500",
  },
  UNCERTAIN: {
    label: "Uncertain",
    color: "text-amber-700",
    dot: "bg-amber-400",
    barColor: "bg-amber-400",
  },
  LIKELY_CLOSED: {
    label: "Likely closed",
    color: "text-orange-700",
    dot: "bg-orange-500",
    barColor: "bg-orange-500",
  },
  CLOSED: {
    label: "Closed",
    color: "text-red-700",
    dot: "bg-red-500",
    barColor: "bg-red-500",
  },
};

interface Props {
  prediction: Prediction;
  placeId?: string;
  onReset: () => void;
}

export function PredictionCard({ prediction, placeId, onReset }: Props) {
  const cfg = STATUS_CONFIG[prediction.status];
  const confPct = Math.round(prediction.confidence * 100);

  function copyLink() {
    const url = new URL(window.location.href);
    url.searchParams.set("name", prediction.restaurant);
    url.searchParams.set("city", prediction.city);
    if (placeId) url.searchParams.set("place_id", placeId);
    navigator.clipboard.writeText(url.toString());
    toast.success("Link copied");
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mt-8"
    >
      <Card className="overflow-hidden border-border/50 bg-card shadow-sm">
        {/* Hero status block */}
        <div className="px-6 pt-6 pb-5 border-b border-border/40">
          {/* Restaurant name + actions */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                {prediction.city}
              </p>
              <h2 className="text-xl font-bold leading-tight text-foreground truncate">
                {prediction.restaurant}
              </h2>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground/60 hover:text-foreground"
                onClick={copyLink}
                title="Copy link"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground/60 hover:text-foreground"
                onClick={onReset}
                title="Search again"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* The hero status answer */}
          <div className="flex items-center gap-3">
            <span
              className={cn("h-3 w-3 rounded-full flex-shrink-0", cfg.dot)}
            />
            <span
              className={cn(
                "font-display text-4xl font-bold leading-none tracking-tight",
                cfg.color,
              )}
            >
              {cfg.label}
            </span>
          </div>

          {/* Confidence bar — sits right under the status word */}
          <div className="mt-4">
            <Progress value={confPct} className="block">
              <ProgressTrack className="h-1 bg-border/60">
                <ProgressIndicator className={cn("transition-all duration-700", cfg.barColor)} />
              </ProgressTrack>
            </Progress>
            <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
              <span>Confidence</span>
              <span className="tabular-nums font-medium">{confPct}%</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <CardContent className="px-6 py-5">
          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
            {prediction.last_review_date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Last review: {prediction.last_review_date}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              {prediction.review_volume_last_90d} reviews in 90 days
            </span>
          </div>

          {/* Reasoning */}
          <p className="text-sm leading-relaxed text-foreground/80 max-w-prose">
            {prediction.reasoning}
          </p>

          {/* Low evidence warning */}
          {prediction.low_evidence && (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-amber-50 border border-amber-200/70 px-4 py-3 text-sm text-amber-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>Limited data found — this prediction may be less accurate.</span>
            </div>
          )}

          {/* Evidence */}
          <EvidenceList items={prediction.evidence} />

          {/* Error note */}
          {prediction.error && (
            <p className="mt-4 text-xs text-destructive/60">
              Partial errors: {prediction.error}
            </p>
          )}

          {/* Timestamp */}
          <p className="mt-5 text-xs text-muted-foreground/50">
            Checked {new Date(prediction.generated_at).toLocaleString()}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
