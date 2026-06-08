import { useNavigate } from "react-router-dom";
import { EntityLink } from "@/shared/components/navigation/entity-link";
import { entityPaths } from "@/shared/navigation/entity-paths";
import { ResultPill } from "@/components/RatingBadge";
import type { CoachMatchHistoryItem } from "@/modules/profile/services/coach-profile.service";
import { formatMatchDate } from "@/shared/utils";

type CoachMatchHistoryTableProps = {
  readonly matches: readonly CoachMatchHistoryItem[];
  readonly showCompetition?: boolean;
  readonly getMatchHref?: (match: CoachMatchHistoryItem) => string | undefined;
};

export function CoachMatchHistoryTable({
  matches,
  showCompetition = false,
  getMatchHref,
}: CoachMatchHistoryTableProps) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 text-left font-medium">Data</th>
              <th className="px-3 py-2.5 text-left font-medium">Adversario</th>
              {showCompetition ? (
                <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Compet.</th>
              ) : null}
              <th className="px-3 py-2.5 text-center font-medium">Resultado</th>
              <th className="px-3 py-2.5 text-center font-medium">Placar</th>
              <th className="hidden px-3 py-2.5 text-left font-medium sm:table-cell">MVP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {matches.map((match) => {
              const href = getMatchHref?.(match);
              const isClickable = Boolean(href);

              return (
                <tr
                  key={match.id}
                  className={
                    isClickable
                      ? "cursor-pointer transition-colors hover:bg-accent/40"
                      : "transition-colors hover:bg-accent/40"
                  }
                  onClick={
                    isClickable
                      ? () => {
                          navigate(href!);
                        }
                      : undefined
                  }
                >
                  <td className="whitespace-nowrap px-3 py-2.5 text-muted-foreground">
                    {formatMatchDate(match.date)}
                  </td>
                  <td className="px-3 py-2.5 font-medium">
                    <EntityLink
                      to={entityPaths.team(match.opponentId)}
                      onClick={(event) => event.stopPropagation()}
                    >
                      {match.opponent}
                    </EntityLink>
                  </td>
                  {showCompetition ? (
                    <td className="hidden px-3 py-2.5 text-muted-foreground md:table-cell">
                      <EntityLink
                        to={entityPaths.tournament(match.tournamentId)}
                        onClick={(event) => event.stopPropagation()}
                      >
                        {match.competition}
                      </EntityLink>
                    </td>
                  ) : null}
                  <td className="px-3 py-2.5 text-center">
                    <ResultPill result={match.result} />
                  </td>
                  <td className="px-3 py-2.5 text-center tabular-nums">
                    {match.scoreFor}-{match.scoreAgainst}
                  </td>
                  <td className="hidden px-3 py-2.5 sm:table-cell">
                    {match.mvpPlayerId && match.mvpPlayerName ? (
                      <EntityLink
                        to={entityPaths.player(match.mvpPlayerId)}
                        className="text-sm font-medium hover:underline"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {match.mvpPlayerName}
                      </EntityLink>
                    ) : (
                      <span className="text-muted-foreground">-</span>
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
