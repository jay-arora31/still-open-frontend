import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/lib/motion";

interface Props {
  name: string;
  city: string;
  onReset: () => void;
}

export function EmptyState({ name, city, onReset }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      className="mt-12 text-left"
    >
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">
        No matches
      </p>
      <h3 className="font-display text-2xl font-bold text-foreground mb-2">
        Couldn't find that one
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">
        No Google Maps listing for{" "}
        <span className="font-medium text-foreground">"{name}"</span> in{" "}
        <span className="font-medium text-foreground">{city}</span>. Try the
        full name, or add the neighbourhood.
      </p>
      <Button variant="outline" onClick={onReset} className="border-border/60">
        Try a different search
      </Button>
    </motion.div>
  );
}
