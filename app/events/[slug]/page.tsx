import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  getPublicEventBySlug,
  getPublicRegistrationFields,
} from "@/lib/db/queries";
import { categoryLabel } from "@/lib/db/types";
import {
  formatDateRange,
  formatPrice,
  seatsLeft,
} from "@/lib/db/helpers";
import { SiteHeaderView } from "@/components/site-header-view";
import RegistrationForm from "@/app/events/[slug]/registration-form";
import {
  CalendarIcon,
  GlobeIcon,
  MapPinIcon,
  UsersIcon,
} from "@/components/icons";

async function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getPublicEventBySlug(slug);
  if (!event) notFound();
  const fields = await getPublicRegistrationFields(event.id);
  const left = seatsLeft(event.capacity, event.registered_count);
  const percentFull =
    event.capacity && event.capacity > 0
      ? Math.min(100, Math.round((event.registered_count / event.capacity) * 100))
      : null;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeaderView displayName={null} />
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-8">
        <Link href="/events" className="text-sm text-secondary-foreground transition-colors duration-150 hover:text-foreground">
          ← All events
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <span>{categoryLabel(event.category)}</span>
            <span aria-hidden="true">·</span>
            <span>{event.organization_name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-foreground">{formatPrice(event)}</span>
          </p>
          <h1 className="mt-3 font-display text-[40px] leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[56px] sm:tracking-[-0.03em]">
            {event.title}
          </h1>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-base font-medium text-foreground">About this event</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-secondary-foreground">
                {event.description ?? "Details coming soon from the organiser."}
              </p>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="font-medium text-secondary-foreground">Date</dt>
                    <dd className="text-muted-foreground">{formatDateRange(event.starts_at, event.ends_at)}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  {event.is_online ? (
                    <GlobeIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  ) : (
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                  <div>
                    <dt className="font-medium text-secondary-foreground">Location</dt>
                    <dd className="text-muted-foreground">{event.is_online ? "Online event" : (event.location ?? "Location TBA")}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <UsersIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="font-medium text-secondary-foreground">Hosted by</dt>
                    <dd className="text-muted-foreground">{event.organization_name}</dd>
                  </div>
                </div>
              </dl>
            </section>

            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-base font-medium text-foreground">Capacity</h2>
              {percentFull !== null ? (
                <>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${left === 0 ? "bg-[#b42318]" : "bg-primary"}`}
                      style={{ width: `${percentFull}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {event.registered_count} of {event.capacity} seats booked
                    {left === 0 ? " — fully booked" : ` — ${left} remaining`}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  {event.registered_count} people registered so far. Open capacity.
                </p>
              )}
            </section>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <RegistrationForm event={event} fields={fields} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Loading event…
        </div>
      }
    >
      <EventDetail params={params} />
    </Suspense>
  );
}
