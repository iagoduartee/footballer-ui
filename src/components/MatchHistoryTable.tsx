import { useNavigate } from "react-router-dom";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import type { Match } from "@/shared/types";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { RatingBadge, ResultPill } from "./RatingBadge";
import { formatMatchDate } from "@/shared/utils";

export function MatchHistoryTable({
  matches,
  showCompetition = false,
  getMatchHref,
}: {
  matches: Match[];
  showCompetition?: boolean;
  getMatchHref?: (match: Match) => string | undefined;
}) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 text-left font-medium">Data</th>
              <th className="px-3 py-2.5 text-left font-medium">Adversario</th>
              {showCompetition && (
                <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Compet.</th>
              )}
              <th className="px-3 py-2.5 text-center font-medium">Resultado</th>
              <th className="px-3 py-2.5 text-center font-medium">Placar</th>
              <th className="hidden px-3 py-2.5 text-center font-medium md:table-cell">G</th>
              <th className="hidden px-3 py-2.5 text-center font-medium md:table-cell">A</th>
              <th className="px-3 py-2.5 text-right font-medium">Nota</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {matches.map((m) => {
              const href = getMatchHref?.(m);
              const isClickable = Boolean(href);

              return (
                <tr
                  key={m.id}
                  className={isClickable ? "cursor-pointer transition-colors hover:bg-accent/40" : "transition-colors hover:bg-accent/40"}
                  onClick={
                    isClickable
                      ? () => {
                          navigate(href!);
                        }
                      : undefined
                  }
                  onKeyDown={
                    isClickable
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            navigate(href!);
                          }
                        }
                      : undefined
                  }
                  tabIndex={isClickable ? 0 : undefined}
                  role={isClickable ? "link" : undefined}
                >
                  <td className="px-3 py-2.5 font-mono text-xs text-muted-foreground">
                    {formatMatchDate(m.date)}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      {m.homeAway ? (
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-accent font-mono text-[10px] font-bold">
                          {m.homeAway}
                        </span>
                      ) : null}
                      {m.opponentId ? (
                        <EntityLink
                          to={entityPaths.team(m.opponentId)}
                          className="font-medium"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {m.opponent}
                        </EntityLink>
                      ) : (
                        <span className="font-medium">{m.opponent}</span>
                      )}
                    </div>
                  </td>
                  {showCompetition && (
                    <td className="hidden px-3 py-2.5 text-xs text-muted-foreground md:table-cell">
                      {m.tournamentId ? (
                        <EntityLink
                          to={entityPaths.tournament(m.tournamentId)}
                          onClick={(event) => event.stopPropagation()}
                        >
                          {m.competition}
                        </EntityLink>
                      ) : (
                        m.competition
                      )}
                    </td>
                  )}
                  <td className="px-3 py-2.5 text-center">
                    <ResultPill result={m.result} />
                  </td>
                  <td className="px-3 py-2.5 text-center font-mono text-xs tabular-nums">
                    {m.scoreFor}–{m.scoreAgainst}
                  </td>
                  <td className="hidden px-3 py-2.5 text-center font-mono text-xs tabular-nums md:table-cell">
                    {m.goals}
                  </td>
                  <td className="hidden px-3 py-2.5 text-center font-mono text-xs tabular-nums md:table-cell">
                    {m.assists}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    {m.rating > 0 ? (
                      <RatingBadge rating={m.rating} />
                    ) : (
                      <span className="font-mono text-xs text-muted-foreground">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
