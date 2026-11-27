"use client";

import EventForm, { emptyEventForm } from "@/app/dashboard/events/event-form";
import { createEventAction } from "@/app/dashboard/events/actions";

export default function NewEventPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-medium text-foreground">Create event</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Events start as drafts. Publish when you are ready for registrations.
      </p>
      <div className="mt-6 rounded-2xl bg-card p-6 border border-border">
        <EventForm
          initial={emptyEventForm}
          submitLabel="Create draft event"
          onSubmit={createEventAction}
        />
      </div>
    </div>
  );
}
