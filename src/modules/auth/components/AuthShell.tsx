import type { ReactNode } from "react";
import { Trophy } from "lucide-react";

type AuthShellProps = {
  children: ReactNode;
  asideEyebrow: string;
  asideTitle: ReactNode;
  asideDescription: string;
  asideCards: Array<{
    title: string;
    description: string;
  }>;
  reverse?: boolean;
};

function Brand() {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Trophy className="h-5 w-5" />
      </div>
      <span className="font-display text-lg">
        Footballer<span className="text-primary">+</span>
      </span>
    </div>
  );
}

function Aside({
  asideEyebrow,
  asideTitle,
  asideDescription,
  asideCards,
}: Omit<AuthShellProps, "children" | "reverse">) {
  return (
    <aside className="relative hidden overflow-hidden bg-sidebar lg:flex lg:flex-col lg:justify-between lg:p-10">
      <div className="absolute inset-0 pitch-stripes opacity-[0.08]" />
      <div className="relative">
        <Brand />
      </div>
      <div className="relative max-w-md space-y-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
          {asideEyebrow}
        </p>
        <h1 className="font-display text-4xl leading-tight">{asideTitle}</h1>
        <p className="text-sm text-muted-foreground">{asideDescription}</p>
      </div>
      <div className="relative grid grid-cols-3 gap-3 text-xs">
        {asideCards.map((card) => (
          <div key={card.title} className="rounded-md border border-border bg-card/40 p-3">
            <div className="font-display text-sm text-primary">{card.title}</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {card.description}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export function AuthShell({
  children,
  asideEyebrow,
  asideTitle,
  asideDescription,
  asideCards,
  reverse = false,
}: AuthShellProps) {
  const aside = (
    <Aside
      asideEyebrow={asideEyebrow}
      asideTitle={asideTitle}
      asideDescription={asideDescription}
      asideCards={asideCards}
    />
  );

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {!reverse && aside}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Brand />
          </div>
          {children}
        </div>
      </main>
      {reverse && aside}
    </div>
  );
}
