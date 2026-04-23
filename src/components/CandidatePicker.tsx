import { MapPin, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { PlaceCandidate } from "@/api/types";
import { staggerContainer, staggerItem } from "@/lib/motion";

interface Props {
  candidates: PlaceCandidate[];
  restaurantName: string;
  city: string;
  onSelect: (candidate: PlaceCandidate) => void;
  onReset: () => void;
}

export function CandidatePicker({
  candidates,
  restaurantName,
  city,
  onSelect,
  onReset,
}: Props) {
  return (
    <div className="mt-8">
      <div className="mb-5">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
          Multiple matches in {city}
        </p>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Which {restaurantName}?
        </h2>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="flex flex-col gap-2"
      >
        {candidates.map((candidate) => (
            <motion.button
              key={candidate.place_id}
              variants={staggerItem}
              onClick={() => onSelect(candidate)}
              className="group flex w-full items-center gap-4 rounded-xl border border-border/50 bg-card px-5 py-4 text-left transition-all duration-150 hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="min-w-0 flex-1">
                <div className="mb-1">
                  <span className="font-semibold text-foreground leading-tight">
                    {candidate.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate max-w-xs">{candidate.address}</span>
                  </span>
                  {candidate.rating && (
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {candidate.rating.toFixed(1)}
                    </span>
                  )}
                  {candidate.user_ratings_total && (
                    <span>{candidate.user_ratings_total.toLocaleString()} reviews</span>
                  )}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.button>
        ))}
      </motion.div>

      <div className="mt-4 text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Not any of these? Try a different search →
        </Button>
      </div>
    </div>
  );
}
