import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

type ProfileEntityBannerProps = {
  readonly cover: ReactNode;
  readonly avatar: ReactNode;
  readonly info: ReactNode;
  readonly actions?: ReactNode;
  readonly footer?: ReactNode;
  readonly rounded?: "xl" | "2xl";
  readonly className?: string;
};

export function ProfileEntityBanner({
  cover,
  avatar,
  info,
  actions,
  footer,
  rounded = "xl",
  className,
}: ProfileEntityBannerProps) {
  return (
    <div
      className={cn(
        "overflow-hidden border border-border bg-card",
        rounded === "2xl" ? "rounded-2xl" : "rounded-xl",
        className,
      )}
    >
      {cover}

      <div className="flex flex-col gap-4 px-5 pb-5 pt-0">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-1 sm:flex-row sm:items-end sm:gap-4">
            <div className="-mt-8 shrink-0 sm:-mt-10 md:-mt-12">{avatar}</div>
            <div className="min-w-0 flex-1">{info}</div>
          </div>

          {actions ? (
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:shrink-0">
              {actions}
            </div>
          ) : null}
        </div>

        {footer}
      </div>
    </div>
  );
}
