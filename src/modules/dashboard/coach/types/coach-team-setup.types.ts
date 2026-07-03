export type CreateCoachTeamSetupInput = {
  readonly name: string;
  readonly city: string;
  readonly state: string;
  readonly description?: string;
  /** Data URL for local preview only; not sent to API until upload is integrated. */
  readonly logo?: string | null;
  readonly branding?: {
    readonly primaryColor: string;
    readonly secondaryColor: string | null;
    readonly accentColor: string;
  };
};
