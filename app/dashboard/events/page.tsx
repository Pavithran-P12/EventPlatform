import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { getCurrentUser } from "@/lib/auth";
import { getActiveOrganization } from "@/lib/db/org-context";
import { getOrgEvents, getRegistrationCounts } from "@/lib/db/queries";
import { formatDateRange, formatPrice } from "@/lib/db/helpers";
import { PlusIcon } from "@/components/icons";

const STATUS_STYLES: Record<string, string> = {
  draft: "bg-[#fbf1dc] text-[#8a5300] ring-marigold/30",
  published: "bg-accent text-primary ring-primary/20",
  cancelled: "bg-red-50 text-red-700 ring-red-600/20",
  completed: "bg-muted text-secondary-foreground ring-border",
};

async function EventsList() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const active = await getActiveOrganization(user.id);
  if (!active) redirect("/dashboard/organizations/new");
  const events = await getOrgEvents(active.organization.id);
  const counts = await getRegistrationCounts(events.map((e) => e.id));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-medium text-foreground">Events</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {events.length} event{events.length === 1 ? "" : "s"} in {active.organization.name}
          </p>
        </div>
        <Link
          href="/dashboard/events/new"
          className="inline-flex items-center gap-1.5 rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover"
        >
          <PlusIcon className="h-4 w-4" /> Create event
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-card border border-border">
        {events.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-medium text-secondary-foreground">No events yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              Create your first event — it starts as a draft and goes public
              when you publish it.
            </p>
            <Link
              href="/dashboard/events/new"
              className="mt-4 inline-block rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
            >
              Create your first event
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead>
                <tr className="text-[13px] text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Event</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Registered</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {events.map((event) => {
                  const registered = counts.get(event.id) ?? 0;
                  return (
                    <tr key={event.id} className="hover:bg-muted/60">
                      <td className="px-5 py-3">
                        <div>
                            <p className="font-medium text-foreground">{event.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {event.is_online ? "Online" : (event.location ?? "Location TBA")}
                            </p>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">
                        {formatDateRange(event.starts_at, event.ends_at)}
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{formatPrice(event)}</td>
                      <td className="px-5 py-3 text-muted-foreground">
                        {registered}
                        {event.capacity ? ` / ${event.capacity}` : ""}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${STATUS_STYLES[event.status]}`}>
                          {event.status}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex gap-3">
                          <Link href={`/dashboard/events/${event.id}`} className="font-medium text-primary hover:text-primary-hover">
                            Manage
                          </Link>
                          {event.status === "published" ? (
                            <Link href={`/events/${event.slug}`} className="font-medium text-muted-foreground hover:text-foreground">
                              Public page
                            </Link>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardEventsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading events…</p>}>
      <EventsList />
    </Suspense>
  );
}
