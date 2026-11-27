"use client";

import { useMemo, useState } from "react";

import {
  EVENT_CATEGORIES,
  type EventCategory,
  type PublicEvent,
} from "@/lib/db/types";
import EventCard from "@/components/event-card";
import { SiteHeaderView } from "@/components/site-header-view";
import { SearchIcon } from "@/components/icons";

export default function EventsExplorer({ events }: { events: PublicEvent[] }) {
  const [query, setQuery] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [category, setCategory] = useState<EventCategory | "all">("all");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return events.filter((event) => {
      if (category !== "all" && event.category !== category) return false;
      if (freeOnly && !event.is_free) return false;
      if (!term) return true;
      return (
        event.title.toLowerCase().includes(term) ||
        event.organization_name.toLowerCase().includes(term) ||
        (event.location ?? "").toLowerCase().includes(term)
      );
    });
  }, [events, query, freeOnly, category]);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeaderView displayName={null} />
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-[40px] leading-[1.06] tracking-[-0.02em] text-foreground sm:text-[56px] sm:tracking-[-0.03em]">
            Discover events
          </h1>
          <p className="mt-4 text-lg leading-[30px] text-secondary-foreground">
            Symposiums, tournaments, workshops, and community events — hosted by
            verified organisers on p12Vizha.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search events</span>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, organiser, or place…"
              className="w-full rounded-[10px] border border-[#d6cdbe] bg-card py-2 pl-10 pr-3.5 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </label>
          <button
            type="button"
            onClick={() => setFreeOnly((v) => !v)}
            aria-pressed={freeOnly}
            className={`rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors duration-150 ${
              freeOnly
                ? "bg-primary text-white ring-primary/30"
                : "bg-card text-secondary-foreground ring-border hover:ring-[#d6cdbe]"
            }`}
          >
            Free events only
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[{ key: "all" as const, label: "All categories" }, ...EVENT_CATEGORIES].map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCategory(c.key)}
              aria-pressed={category === c.key}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ring-1 transition-colors duration-150 ${
                category === c.key
                  ? "bg-[#161513] text-white ring-foreground"
                  : "bg-card text-secondary-foreground ring-border hover:ring-[#d6cdbe]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} event{filtered.length === 1 ? "" : "s"} found
        </p>

        {filtered.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#d6cdbe] bg-card px-6 py-16 text-center">
            <p className="text-base font-medium text-foreground">No events match your filters</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              Try a different search term, or check back soon — new events are
              published every week.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFreeOnly(false);
                setCategory("all");
              }}
              className="mt-5 rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
