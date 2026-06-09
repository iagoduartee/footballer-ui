import { Badge } from "@/shared/components/ui/badge";
import { Card } from "@/shared/components/ui/card";
import { FeedPageCardBody } from "@/modules/feed/components/feed-page-card-body";
import { getFeedPageCardHeader } from "@/modules/feed/components/feed-page-card-header";
import type { FeedItem } from "@/modules/feed/types/feed.types";
import { useRelativeNow } from "@/modules/feed/hooks/use-relative-now";
import { formatFeedRelativeTime } from "@/modules/feed/utils/format-feed-relative-time";

type FeedPageCardProps = {
  readonly item: FeedItem;
};

export function FeedPageCard({ item }: FeedPageCardProps) {
  const now = useRelativeNow();
  const header = getFeedPageCardHeader(item.eventType);

  return (
    <Card className="group rounded-2xl border-border/60 bg-card/60 p-4 transition-colors hover:border-primary/40 md:p-5">
      <div className="flex items-start gap-3 md:gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${header.tone} shadow-inner`}
        >
          {header.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="rounded-full border-border/60 text-[10px] uppercase tracking-widest"
            >
              {header.label}
            </Badge>
            <time
              dateTime={item.occurredAt}
              className="text-[11px] text-muted-foreground"
            >
              {formatFeedRelativeTime(item.occurredAt, now)}
            </time>
          </div>
          <FeedPageCardBody item={item} />
        </div>
      </div>
    </Card>
  );
}
