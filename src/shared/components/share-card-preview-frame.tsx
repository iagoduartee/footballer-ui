import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/shared/utils";

/** Keeps share dialogs inside the small viewport, including mobile browser chrome. */
export const shareCardDialogClassName =
  "flex max-h-[calc(100svh-2.5rem)] w-[calc(100%-1.5rem)] max-w-md flex-col gap-0 overflow-hidden p-0 sm:max-w-lg";

type ShareCardPreviewFrameProps = {
  readonly aspectRatio: string;
  /**
   * Vertical space taken by the rest of the dialog (header, toggles, actions).
   * Pass a CSS length such as "24rem".
   */
  readonly chromeReserve: string;
  readonly className?: string;
  readonly children: ReactNode;
};

export function ShareCardPreviewFrame({
  aspectRatio,
  chromeReserve,
  className,
  children,
}: ShareCardPreviewFrameProps) {
  const frameStyle: CSSProperties = {
    aspectRatio,
    width: `min(16.25rem, 100%, max(7.5rem, calc((100svh - 2.5rem - ${chromeReserve}) * (${aspectRatio}))))`,
  };

  return (
    <div className={cn("relative mx-auto overflow-hidden", className)} style={frameStyle}>
      {children}
    </div>
  );
}
