import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const MESSAGES = [
  "Checking recent reviews…",
  "Scanning Google Maps data…",
  "Looking for closure signals…",
  "Analysing review recency…",
  "Cross-referencing web sources…",
  "Pulling the latest mentions…",
];

export function LoadingSkeleton() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMsgIdx((i) => (i + 1) % MESSAGES.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-8">
      {/* Animated status placeholder */}
      <div className="mb-5">
        <Skeleton className="h-3 w-20 mb-2" />
        <Skeleton className="h-7 w-48 mb-4" />
        <div className="flex items-center gap-3">
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-10 w-36" />
        </div>
        <Skeleton className="mt-4 h-1 w-full rounded-full" />
        <div className="mt-1.5 flex justify-between">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-8" />
        </div>
      </div>

      <Card className="overflow-hidden border-border/50 bg-card">
        <CardContent className="px-6 py-5">
          {/* Meta */}
          <div className="mb-4 flex gap-4">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3.5 w-28" />
          </div>
          {/* Reasoning lines */}
          <div className="space-y-2 mb-6">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-3/4" />
          </div>

          {/* Loading message */}
          <p
            key={msgIdx}
            className="text-xs text-muted-foreground/60 animate-pulse"
          >
            {MESSAGES[msgIdx]}
          </p>

          {/* Evidence placeholders */}
          <div className="mt-5 flex flex-col gap-2.5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-border/40 bg-muted/40 p-3.5"
              >
                <div className="mb-2 flex gap-2">
                  <Skeleton className="h-4 w-24 rounded-full" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="mt-1 h-3.5 w-3/4" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
