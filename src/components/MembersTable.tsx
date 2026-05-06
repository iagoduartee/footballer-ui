import { PositionBadge } from "./PositionBadge";
import type { MyTeamResponse } from "@/modules/team/services/myTeam.service";

type TeamPlayer = MyTeamResponse["players"][number];

export function MembersTable({ members }: { members: TeamPlayer[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="w-12 px-3 py-2.5 text-left font-medium">#</th>
              <th className="px-3 py-2.5 text-left font-medium">Jogador</th>
              <th className="px-3 py-2.5 text-left font-medium">Pos</th>
              <th className="hidden px-3 py-2.5 text-left font-medium sm:table-cell">Pe</th>
              <th className="hidden px-3 py-2.5 text-right font-medium md:table-cell">Altura</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {members.map((m) => (
              <tr key={m.id} className="transition-colors hover:bg-accent/40">
                <td className="px-3 py-3 font-mono text-sm font-semibold text-muted-foreground">
                  {m.id.slice(0, 2).toUpperCase()}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-semibold">
                      {m.user.name
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <span className="font-medium">{m.user.name}</span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <PositionBadge position={m.position} />
                </td>
                <td className="hidden px-3 py-3 font-mono text-xs text-muted-foreground sm:table-cell">
                  {m.foot}
                </td>
                <td className="hidden px-3 py-3 text-right font-mono text-xs tabular-nums text-muted-foreground md:table-cell">
                  {m.height} cm
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
