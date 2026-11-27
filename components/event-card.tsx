import Link from "next/link";

import { categoryLabel, type PublicEvent } from "@/lib/db/types";
import { formatDateRange, formatPrice, seatsLeft } from "@/lib/db/helpers";
import {
  ArrowRightIcon,
  CalendarIcon,
  GlobeIcon,
  MapPinIcon,
  UsersIcon,
} from "@/components/icons";

// Each event reads as an entry pass: the event on top, the perforation,
// then the practical details below the tear-line.
export default function EventCard({ event }: { event: PublicEvent }) {
  const left = seatsLeft(event.capacity, event.registered_count);
  const soldOut = left === 0;

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-card shadow-card transition-colors duration-150 [--notch:var(--background)] hover:border-[#d6cdbe]"
    >
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <div className="flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
          <span>{categoryLabel(event.category)}</span>
          <span className="font-mono tabular-nums text-foreground">{formatPrice(event)}</span>
        </div>
        <p className="mt-4 text-lg font-medium leading-6 text-foreground">{event.title}</p>
        <p className="mt-1 truncate text-sm text-secondary-foreground">{event.organization_name}</p>
      </div>

      <div className="ep-perforation" aria-hidden="true" />

      <div className="px-6 pb-5 pt-5">
        <div className="space-y-2 text-sm text-secondary-foreground">
          <p className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
            {formatDateRange(event.starts_at, event.ends_at)}
          </p>
          <p className="flex items-center gap-2">
            {event.is_online ? (
              <GlobeIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
            ) : (
              <MapPinIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
            <span className="truncate">
              {event.is_online ? "Online event" : (event.location ?? "Location TBA")}
            </span>
          </p>
          <p className="flex items-center gap-2 tabular-nums">
            <UsersIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
            {event.registered_count} registered
            {event.capacity ? ` · ${event.capacity} seats` : ""}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between text-sm">
          {soldOut ? (
            <span className="text-[#b42318]">Sold out</span>
          ) : left !== null && left <= 20 ? (
            <span className="text-[#9a5b00]">Only {left} seats left</span>
          ) : (
            <span className="text-primary">Registration open</span>
          )}
          <span className="inline-flex items-center gap-1 text-foreground">
            View details
            <ArrowRightIcon className="h-4 w-4 text-muted-foreground transition-colors duration-150 group-hover:text-foreground" />
          </span>
        </div>
      </div>
    </Link>
  );
}
