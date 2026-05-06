/** Convite no formato antigo dos fixtures (sidebar / dev), não confundir com `Invite` da API. */

export type InvitationStatus = "Pending" | "Accepted" | "Rejected";

export type Invitation = {
  id: string;
  teamName: string;
  teamShort: string;
  coach: string;
  league: string;
  date: string;
  status: InvitationStatus;
  message?: string;
};
