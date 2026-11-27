"use client";

import { useState } from "react";

import type { EventFormInput } from "@/lib/validation/phase3";
import { EVENT_CATEGORIES, type EventCategory } from "@/lib/db/types";
import { CheckCircleIcon } from "@/components/icons";

const MODULE_OPTIONS = [
  { key: "registration", label: "Registration", description: "Collect attendee sign-ups" },
  { key: "payments", label: "Payments", description: "Paid tickets (checkout in Phase 4)" },
  { key: "schedule", label: "Schedule", description: "Sessions and agenda" },
  { key: "checkin", label: "Check-in", description: "Attendance tracking" },
] as const;

export type EventFormValues = {
  title: string;
  category: EventCategory;
  description: string;
  startsAt: string;
  endsAt: string;
  location: string;
  isOnline: boolean;
  capacity: string;
  isFree: boolean;
  priceInr: string;
  modules: string[];
};

export const emptyEventForm: EventFormValues = {
  title: "",
  category: "community",
  description: "",
  startsAt: "",
  endsAt: "",
  location: "",
  isOnline: false,
  capacity: "",
  isFree: true,
  priceInr: "",
  modules: ["registration"],
};

const inputClass =
  "mt-1.5 w-full rounded-[10px] border border-[#d6cdbe] bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function EventForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial: EventFormValues;
  submitLabel: string;
  onSubmit: (input: EventFormInput) => Promise<{ error?: string; success?: string }>;
}) {
  const [values, setValues] = useState<EventFormValues>(initial);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function set<K extends keyof EventFormValues>(key: K, value: EventFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function toggleModule(key: string) {
    setValues((prev) => ({
      ...prev,
      modules: prev.modules.includes(key)
        ? prev.modules.filter((m) => m !== key)
        : [...prev.modules, key],
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    if (new Date(values.endsAt) <= new Date(values.startsAt)) {
      setError("End time must be after start time.");
      return;
    }
    if (!values.isFree && !(Number(values.priceInr) > 0)) {
      setError("Paid events must have a price greater than zero.");
      return;
    }
    setPending(true);
    const result = await onSubmit({
      title: values.title,
      category: values.category,
      description: values.description || undefined,
      startsAt: values.startsAt,
      endsAt: values.endsAt,
      location: values.isOnline ? undefined : values.location || undefined,
      isOnline: values.isOnline,
      capacity: values.capacity ? Number(values.capacity) : null,
      isFree: values.isFree,
      priceInr: values.isFree ? 0 : Number(values.priceInr),
      modules: values.modules as EventFormInput["modules"],
    });
    setPending(false);
    if (result.error) setError(result.error);
    if (result.success) setSuccess(result.success);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error ? (
        <p role="alert" className="rounded-[10px] bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </p>
      ) : null}
      {success ? (
        <p className="flex items-center gap-2 rounded-[10px] bg-accent px-4 py-3 text-sm font-medium text-primary ring-1 ring-primary/20">
          <CheckCircleIcon className="h-4 w-4" /> {success}
        </p>
      ) : null}

      <div>
        <label htmlFor="event-title" className="text-sm font-medium text-secondary-foreground">Event title</label>
        <input id="event-title" required minLength={3} maxLength={200} value={values.title}
          onChange={(e) => set("title", e.target.value)} placeholder="e.g. Innovate 2026 Tech Symposium"
          className={inputClass} />
      </div>

      <div>
        <label htmlFor="event-category" className="text-sm font-medium text-secondary-foreground">Category</label>
        <select id="event-category" value={values.category}
          onChange={(e) => set("category", e.target.value as EventCategory)}
          className={inputClass}>
          {EVENT_CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>{c.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="event-description" className="text-sm font-medium text-secondary-foreground">Description</label>
        <textarea id="event-description" rows={4} maxLength={10000} value={values.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="What is this event about? Who should attend?"
          className={inputClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="event-starts" className="text-sm font-medium text-secondary-foreground">Starts</label>
          <input id="event-starts" type="datetime-local" required value={values.startsAt}
            onChange={(e) => set("startsAt", e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="event-ends" className="text-sm font-medium text-secondary-foreground">Ends</label>
          <input id="event-ends" type="datetime-local" required value={values.endsAt}
            onChange={(e) => set("endsAt", e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="event-location" className="text-sm font-medium text-secondary-foreground">Location</label>
          <input id="event-location" maxLength={500} disabled={values.isOnline} value={values.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder={values.isOnline ? "Online event" : "e.g. Main Auditorium, Campus"}
            className={`${inputClass} disabled:bg-muted disabled:text-muted-foreground`} />
          <label className="mt-2 flex items-center gap-2 text-sm text-secondary-foreground">
            <input type="checkbox" checked={values.isOnline}
              onChange={(e) => set("isOnline", e.target.checked)}
              className="h-4 w-4 rounded border-[#d6cdbe] accent-primary" />
            This is an online event
          </label>
        </div>
        <div>
          <label htmlFor="event-capacity" className="text-sm font-medium text-secondary-foreground">
            Capacity <span className="font-normal text-muted-foreground">(blank = unlimited)</span>
          </label>
          <input id="event-capacity" type="number" min={1} max={1000000} value={values.capacity}
            onChange={(e) => set("capacity", e.target.value)} placeholder="e.g. 300"
            className={inputClass} />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-secondary-foreground">Ticket type</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => set("isFree", true)}
            className={`rounded-[10px] px-4 py-3 text-left text-sm ring-1 transition-colors duration-150 ${values.isFree ? "bg-accent font-medium text-primary ring-primary/30" : "bg-card text-secondary-foreground ring-border hover:ring-[#d6cdbe]"}`}>
            Free event
          </button>
          <button type="button" onClick={() => set("isFree", false)}
            className={`rounded-[10px] px-4 py-3 text-left text-sm ring-1 transition-colors duration-150 ${!values.isFree ? "bg-accent font-medium text-primary ring-primary/30" : "bg-card text-secondary-foreground ring-border hover:ring-[#d6cdbe]"}`}>
            Paid event
          </button>
        </div>
        {!values.isFree ? (
          <div className="mt-3">
            <label htmlFor="event-price" className="text-sm font-medium text-secondary-foreground">Price (INR)</label>
            <input id="event-price" type="number" min={1} step="0.01" required value={values.priceInr}
              onChange={(e) => set("priceInr", e.target.value)} placeholder="e.g. 499"
              className={inputClass} />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Online checkout with PayPal arrives in Phase 4. Paid events can be
              created and published now; registration opens with checkout.
            </p>
          </div>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-secondary-foreground">Modules</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {MODULE_OPTIONS.map((option) => {
            const active = values.modules.includes(option.key);
            return (
              <button key={option.key} type="button" onClick={() => toggleModule(option.key)}
                aria-pressed={active}
                className={`rounded-[10px] px-4 py-3 text-left ring-1 transition-colors duration-150 ${active ? "bg-accent ring-primary/30" : "bg-card ring-border hover:ring-[#d6cdbe]"}`}>
                <span className={`text-sm font-medium ${active ? "text-primary" : "text-secondary-foreground"}`}>
                  {option.label}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{option.description}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <button type="submit" disabled={pending}
        className="w-full rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-6">
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
