import type { Match } from "@/lib/mock-data";
import { PositionBadge } from "./PositionBadge";
import { RatingBadge, ResultPill } from "./RatingBadge";
import { formatMatchDate } from "@/lib/format";

export function MatchHistoryTable({
  matches,
  showCompetition = false,
}: {
  matches: Match[];
  showCompetition?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 text-left font-medium">Date</th>
              <th className="px-3 py-2.5 text-left font-medium">Opponent</th>
              {showCompetition && (
                <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Comp.</th>
              )}
              <th className="px-3 py-2.5 text-center font-medium">Res</th>
              <th className="px-3 py-2.5 text-center font-medium">Score</th>
              <th className="hidden px-3 py-2.5 text-center font-medium sm:table-cell">Pos</th>
              <th className="hidden px-3 py-2.5 text-center font-medium sm:table-cell">Min</th>
              <th className="hidden px-3 py-2.5 text-center font-medium md:table-cell">G</th>
              <th className="hidden px-3 py-2.5 text-center font-medium md:table-cell">A</th>
              <th className="px-3 py-2.5 text-right font-medium">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {matches.map((m) => (
              <tr key={m.id} className="transition-colors hover:bg-accent/40">
                <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                  {formatMatchDate(m.date)}
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-accent font-mono text-[10px] font-bold">
                      {m.homeAway}
                    </span>
                    <span className="font-medium">{m.opponent}</span>
                  </div>
                </td>
                {showCompetition && (
                  <td className="hidden px-3 py-2.5 text-xs text-muted-foreground md:table-cell">
                    {m.competition}
                  </td>
                )}
                <td className="px-3 py-2.5 text-center">
                  <ResultPill result={m.result} />
                </td>
                <td className="px-3 py-2.5 text-center font-mono text-xs tabular-nums">
                  {m.scoreFor}–{m.scoreAgainst}
                </td>
                <td className="hidden px-3 py-2.5 text-center sm:table-cell">
                  <PositionBadge position={m.position} />
                </td>
                <td className="hidden px-3 py-2.5 text-center font-mono text-xs tabular-nums text-muted-foreground sm:table-cell">
                  {m.minutes}'
                </td>
                <td className="hidden px-3 py-2.5 text-center font-mono text-xs tabular-nums md:table-cell">
                  {m.goals}
                </td>
                <td className="hidden px-3 py-2.5 text-center font-mono text-xs tabular-nums md:table-cell">
                  {m.assists}
                </td>
                <td className="px-3 py-2.5 text-right">
                  <RatingBadge rating={m.rating} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
