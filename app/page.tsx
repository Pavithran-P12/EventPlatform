import Link from "next/link";
import { Suspense } from "react";

import EventCard from "@/components/event-card";
import {
  ArrowRightIcon,
  CardIcon,
  CheckCircleIcon,
  FormIcon,
  LayoutGridIcon,
} from "@/components/icons";
import OrganiserPreview from "@/components/organiser-preview";
import { SiteHeader } from "@/components/site-header";
import { getPublicEvents } from "@/lib/db/queries";

const features = [
  {
    icon: LayoutGridIcon,
    title: "Reusable event modules",
    text: "Registration, payments, schedules, and check-in snap into any event — symposium, tournament, workshop, or meetup.",
  },
  {
    icon: FormIcon,
    title: "Custom registration forms",
    text: "Build forms with the fields you actually need. Capacity limits and duplicate protection built in.",
  },
  {
    icon: CardIcon,
    title: "Payments without spreadsheets",
    text: "Collect fees online, track who has paid, and reconcile everything from one dashboard.",
  },
  {
    icon: CheckCircleIcon,
    title: "Fast day-of check-in",
    text: "Search or scan to check participants in. No more paper lists at the gate.",
  },
];

const eventTypes = [
  "college symposiums",
  "sports tournaments",
  "workshops",
  "community events",
  "conferences",
  "alumni meets",
];

async function FeaturedEvents() {
  const events = await getPublicEvents();
  const featured = events.slice(0, 3);
  if (featured.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d6cdbe] bg-card px-6 py-12 text-center">
        <p className="font-medium text-foreground">New events are being published</p>
        <p className="mx-auto mt-1 max-w-sm text-sm text-secondary-foreground">
          Organisers are setting up right now. Browse the discovery page or
          create the first event for your organisation.
        </p>
        <Link
          href="/dashboard/events/new"
          className="mt-6 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
        >
          Create an event
        </Link>
      </div>
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense
        fallback={<div className="h-16 border-b border-border bg-background" />}
      >
        <SiteHeader />
      </Suspense>
      <main className="flex-1">
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-4 pb-24 pt-16 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:pt-24">
          <div className="ep-rise max-w-xl">
            <h1 className="font-display text-[44px] leading-[1.04] tracking-[-0.02em] text-foreground sm:text-[64px] sm:tracking-[-0.03em]">
              Registrations, payments and check-in for every event you run
            </h1>
            <p className="mt-6 text-lg leading-[30px] text-secondary-foreground">
              Create the event, collect fees online, publish the schedule and
              check people in at the gate. One platform for {eventTypes.slice(0, -1).join(", ")} and {eventTypes.at(-1)}.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/events/new"
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-primary px-5 font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
              >
                Create your event
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/events"
                className="inline-flex h-12 items-center rounded-[10px] border border-border bg-card px-5 font-medium text-foreground transition-colors duration-150 hover:bg-muted"
              >
                Browse events
              </Link>
            </div>
          </div>
          <div className="ep-rise [animation-delay:60ms]">
            <OrganiserPreview />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
          <div className="grid gap-x-8 gap-y-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title}>
                <feature.icon className="h-[18px] w-[18px] text-muted-foreground" />
                <h3 className="mt-4 font-medium text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-[22px] text-secondary-foreground">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[28px] font-medium leading-tight text-foreground sm:text-[32px]">
                Featured events
              </h2>
              <p className="mt-2 text-secondary-foreground">Happening soon on p12Vizha</p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors duration-150 hover:text-primary-hover"
            >
              View all events
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <Suspense
            fallback={<p className="text-sm text-muted-foreground">Loading events…</p>}
          >
            <FeaturedEvents />
          </Suspense>
        </section>

        <section className="bg-[#161513]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-[36px] leading-[1.08] tracking-[-0.02em] text-[#efe9de] sm:text-[44px]">
                Your next event, minus the chaos
              </h2>
              <p className="mt-4 leading-7 text-[#aaa398]">
                Set up in minutes. Reuse your forms, schedules and settings for
                every event after that.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[10px] bg-[#efe9de] px-5 font-medium text-[#161513] transition-colors duration-150 hover:bg-white"
            >
              Open the organiser dashboard
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <p className="font-medium text-foreground">p12Vizha</p>
          <p>One platform for symposiums, tournaments, workshops, and community events.</p>
          <p>© 2026 p12Vizha</p>
        </div>
      </footer>
    </div>
  );
}
