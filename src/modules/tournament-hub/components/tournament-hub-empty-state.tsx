type TournamentHubEmptyStateProps = {
  readonly text: string;
};

export function TournamentHubEmptyState({ text }: TournamentHubEmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/40 p-5 text-center text-xs text-muted-foreground">
      {text}
    </div>
  );
}
