import { CheckCircle2, CircleSlash, Heart, ListChecks, ListPlus, Play, Star } from "lucide-react";
import type { ComponentType } from "react";

import { Card, CardContent } from "@/components/ui/card";
import type { DashboardSummary } from "@/features/dashboard";
import { cn } from "@/lib/utils";

type SummaryTileProps = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
};

type LibrarySummaryTilesProps = {
  summary: DashboardSummary;
  centerRows?: boolean;
};

function SummaryTile({ icon: Icon, label, value }: SummaryTileProps) {
  return (
    <Card className="flex h-full min-w-0 bg-card/80">
      <CardContent className="flex min-h-14 min-w-0 flex-1 items-center gap-2 p-2 sm:min-h-16 sm:gap-3 sm:p-3">
        <div
          aria-hidden="true"
          className="flex size-7 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground sm:size-8"
        >
          <Icon className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs text-muted-foreground">{label}</p>
          <p className="mt-0.5 text-xl font-semibold leading-none">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function LibrarySummaryTiles({ summary, centerRows = false }: LibrarySummaryTilesProps) {
  return (
    <div className={cn(
      "gap-2",
      centerRows
        ? "flex flex-wrap justify-center [--summary-columns:2] sm:[--summary-columns:3] lg:[--summary-columns:7] [&>*]:basis-[calc((100%+0.5rem)/var(--summary-columns)-0.5rem)]"
        : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7",
    )}>
      <SummaryTile icon={ListPlus} label="Total shows" value={summary.totalShows} />
      <SummaryTile icon={Play} label="Watching" value={summary.watchingCount} />
      <SummaryTile icon={ListChecks} label="Caught up" value={summary.caughtUpCount} />
      <SummaryTile icon={CheckCircle2} label="Completed" value={summary.completedCount} />
      <SummaryTile icon={Star} label="Watchlist" value={summary.watchlistCount} />
      <SummaryTile icon={CircleSlash} label="Dropped" value={summary.droppedCount} />
      <SummaryTile icon={Heart} label="Favourites" value={summary.favouriteCount} />
    </div>
  );
}
