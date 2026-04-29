import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Inbox } from "lucide-react";
import { invitations as initialInvitations, type InvitationStatus } from "@/lib/mock-data";
import { InvitationCard } from "@/components/InvitationCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/invitations")({
  head: () => ({
    meta: [
      { title: "Invitations — Pitch11" },
      { name: "description", content: "Manage your team invitations: pending, accepted, and rejected." },
    ],
  }),
  component: InvitationsPage,
});

const tabs: { key: InvitationStatus; label: string }[] = [
  { key: "Pending", label: "Pending" },
  { key: "Accepted", label: "Accepted" },
  { key: "Rejected", label: "Rejected" },
];

function InvitationsPage() {
  const [invites, setInvites] = useState(initialInvitations);
  const [active, setActive] = useState<InvitationStatus>("Pending");

  const handleAccept = (id: string) =>
    setInvites((arr) => arr.map((i) => (i.id === id ? { ...i, status: "Accepted" } : i)));
  const handleReject = (id: string) =>
    setInvites((arr) => arr.map((i) => (i.id === id ? { ...i, status: "Rejected" } : i)));

  const counts = {
    Pending: invites.filter((i) => i.status === "Pending").length,
    Accepted: invites.filter((i) => i.status === "Accepted").length,
    Rejected: invites.filter((i) => i.status === "Rejected").length,
  };

  const filtered = invites.filter((i) => i.status === active);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Invitations</p>
        <h1 className="font-display text-3xl font-bold">Team Invitations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review offers from clubs and coaches across leagues.
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-border bg-card p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={cn(
              "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active === t.key
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {t.label}
            <span
              className={cn(
                "ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold",
                active === t.key
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card/50 p-12 text-center">
            <Inbox className="mx-auto h-10 w-10 text-muted-foreground" />
            <h3 className="mt-3 font-display text-lg font-semibold">No {active.toLowerCase()} invitations</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Nothing here right now. Check back later.
            </p>
          </div>
        ) : (
          filtered.map((inv) => (
            <InvitationCard
              key={inv.id}
              invitation={inv}
              onAccept={handleAccept}
              onReject={handleReject}
            />
          ))
        )}
      </div>
    </div>
  );
}
