import { cn } from "@/shared/utils";

type DiscoverPaginationProps = {
  readonly page: number;
  readonly pageCount: number;
  readonly onPageChange: (page: number) => void;
};

export function DiscoverPagination({ page, pageCount, onPageChange }: DiscoverPaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {Array.from({ length: pageCount }).map((_, index) => {
        const pageNumber = index + 1;
        const isActive = pageNumber === page;
        return (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            className={cn(
              "h-8 min-w-8 rounded-full px-3 text-xs font-bold transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {pageNumber}
          </button>
        );
      })}
    </div>
  );
}
