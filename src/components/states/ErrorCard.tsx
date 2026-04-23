import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/lib/motion";

interface Props {
  message: string;
  onReset: () => void;
}

export function ErrorCard({ message, onReset }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="initial"
      animate="animate"
      className="mt-10 text-left"
    >
      <p className="text-xs font-medium uppercase tracking-widest text-destructive/70 mb-2">
        Something went wrong
      </p>
      <h3 className="font-display text-2xl font-bold text-foreground mb-2">
        Couldn't complete the check
      </h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">{message}</p>
      <Button variant="outline" onClick={onReset} className="border-border/60">
        Try again
      </Button>
    </motion.div>
  );
}
