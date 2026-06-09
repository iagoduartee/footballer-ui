import type { TournamentAwardType } from "@/shared/constants/tournament-award-catalog";

export type TournamentAward = {
  readonly id: string;
  readonly type: TournamentAwardType;
  readonly playerId: string;
  readonly playerName: string;
  readonly teamId: string;
  readonly teamName: string;
  readonly statValue: number | null;
  readonly tournamentId: string;
  readonly tournamentName: string;
  readonly createdAt: string;
};

export type TournamentPlayerParticipant = {
  readonly playerId: string;
  readonly playerName: string;
  readonly teamId: string;
  readonly teamName: string;
};

export type PlayerTournamentAward = {
  readonly type: TournamentAwardType;
  readonly tournamentId: string;
  readonly tournamentName: string;
  readonly statValue: number | null;
  readonly createdAt: string;
};
