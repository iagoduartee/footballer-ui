type FeedPageTeamLineProps = {
  readonly name: string;
  readonly score: number;
  readonly winner: boolean;
  readonly align?: "left" | "right";
};

export function FeedPageTeamLine({
  name,
  score,
  winner,
  align = "left",
}: FeedPageTeamLineProps) {
  return (
    <div className={`flex flex-1 items-center gap-2 ${align === "right" ? "justify-end" : ""}`}>
      {align === "left" ? (
        <span className={`text-sm font-medium ${winner ? "text-foreground" : "text-muted-foreground"}`}>
          {name}
        </span>
      ) : null}
      <span
        className={`font-display text-lg font-bold tabular-nums ${
          winner ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {score}
      </span>
      {align === "right" ? (
        <span className={`text-sm font-medium ${winner ? "text-foreground" : "text-muted-foreground"}`}>
          {name}
        </span>
      ) : null}
    </div>
  );
}
