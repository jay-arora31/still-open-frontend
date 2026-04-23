import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { EvidenceItem as EvidenceItemType } from "@/api/types";
import { EvidenceItem } from "./EvidenceItem";

const INITIAL_VISIBLE = 3;

interface Props {
  items: EvidenceItemType[];
}

export function EvidenceList({ items }: Props) {
  const [expanded, setExpanded] = useState(false);
  if (!items.length) return null;

  const visible = expanded ? items : items.slice(0, INITIAL_VISIBLE);
  const hasMore = items.length > INITIAL_VISIBLE;

  return (
    <div className="mt-5">
      <Separator className="mb-4" />
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Evidence ({items.length} source{items.length !== 1 ? "s" : ""})
      </h3>
      <div className="flex flex-col gap-2.5">
        {visible.map((item, idx) => (
          <EvidenceItem key={idx} item={item} />
        ))}
      </div>
      {hasMore && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 w-full gap-1.5 text-muted-foreground"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              Show less
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              Show all {items.length} sources
            </>
          )}
        </Button>
      )}
    </div>
  );
}
