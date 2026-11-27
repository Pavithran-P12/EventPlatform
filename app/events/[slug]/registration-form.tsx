"use client";

import { useActionState, useState } from "react";

import type { PublicEvent, RegistrationFieldRecord } from "@/lib/db/types";
import { formatPrice, seatsLeft } from "@/lib/db/helpers";
import { registerForEventAction } from "@/app/events/actions";
import {
  startPaidCheckoutAction,
  type CheckoutState,
} from "@/app/events/[slug]/checkout/actions";
import { CheckCircleIcon } from "@/components/icons";

const inputClass =
  "mt-1.5 w-full rounded-[10px] border border-[#d6cdbe] bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function RegistrationForm({
  event,
  fields,
}: {
  event: PublicEvent;
  fields: RegistrationFieldRecord[];
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const left = seatsLeft(event.capacity, event.registered_count);
  const soldOut = left === 0;

  if (!event.is_free) {
    return <PaidCheckoutForm event={event} soldOut={soldOut} left={left} />;
  }

  if (success) {
    return (
      <div className="rounded-2xl bg-card p-6 text-center border border-border">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
          <CheckCircleIcon className="h-6 w-6" />
        </span>
        <h2 className="mt-3 text-base font-medium text-foreground">You&apos;re registered!</h2>
        <p className="mt-1 text-sm text-muted-foreground">{success}</p>
        <p className="mt-3 rounded-[10px] bg-background px-3 py-2 text-xs text-muted-foreground ring-1 ring-border">
          {fullName} · {email}
        </p>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!fullName.trim()) return setError("Please enter your full name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setError("Please enter a valid email address.");
    }
    setPending(true);
    const result = await registerForEventAction(event.id, event.slug, {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
    });
    setPending(false);
    if (result.error) setError(result.error);
    if (result.success) setSuccess(result.success);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-card p-6 border border-border"
      aria-label={`Register for ${event.title}`}
    >
      <h2 className="text-base font-medium text-foreground">Register for this event</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {soldOut
          ? "This event is fully booked."
          : left !== null
            ? `${left} of ${event.capacity} seats remaining.`
            : "Free registration — no account needed."}
      </p>

      {error ? (
        <p role="alert" className="mt-4 rounded-[10px] bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </p>
      ) : null}

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="reg-name" className="text-sm font-medium text-secondary-foreground">Full name</label>
          <input id="reg-name" autoComplete="name" required value={fullName}
            onChange={(e) => setFullName(e.target.value)} placeholder="Your full name"
            disabled={soldOut} className={`${inputClass} disabled:bg-muted`} />
        </div>
        <div>
          <label htmlFor="reg-email" className="text-sm font-medium text-secondary-foreground">Email</label>
          <input id="reg-email" type="email" autoComplete="email" required value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
            disabled={soldOut} className={`${inputClass} disabled:bg-muted`} />
        </div>
        <div>
          <label htmlFor="reg-phone" className="text-sm font-medium text-secondary-foreground">
            Phone <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="reg-phone" type="tel" autoComplete="tel" value={phone}
            onChange={(e) => setPhone(e.target.value)} placeholder="+91 …"
            disabled={soldOut} className={`${inputClass} disabled:bg-muted`} />
        </div>
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={`reg-field-${field.id}`} className="text-sm font-medium text-secondary-foreground">
              {field.label}
              {field.is_required ? "" : <span className="font-normal text-muted-foreground"> (optional)</span>}
            </label>
            <input id={`reg-field-${field.id}`} disabled placeholder="Collected at the venue for now"
              className={`${inputClass} bg-background`} />
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={soldOut || pending}
        className="mt-5 w-full rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-[#9db8a8]"
      >
        {soldOut ? "Sold out" : pending ? "Registering…" : "Register free"}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Guest registration — no account needed. One registration per email.
      </p>
    </form>
  );
}

function PaidCheckoutForm({
  event,
  soldOut,
  left,
}: {
  event: PublicEvent;
  soldOut: boolean;
  left: number | null;
}) {
  const action = startPaidCheckoutAction.bind(null, event.slug);
  const [state, formAction, pending] = useActionState<CheckoutState, FormData>(
    action,
    { error: null },
  );

  return (
    <form
      action={formAction}
      className="rounded-2xl bg-card p-6 border border-border"
      aria-label={`Register and pay for ${event.title}`}
    >
      <h2 className="text-base font-medium text-foreground">
        Register &amp; pay
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {soldOut
          ? "This event is fully booked."
          : left !== null
            ? `${left} of ${event.capacity} seats remaining.`
            : "Secure checkout via PayPal."}
      </p>
      <p className="mt-3 flex items-center justify-between rounded-[10px] bg-background px-4 py-3 ring-1 ring-border">
        <span className="text-sm text-muted-foreground">Ticket price</span>
        <span className="text-base font-medium text-foreground">
          {formatPrice(event)}
        </span>
      </p>

      {state.error ? (
        <p role="alert" className="mt-4 rounded-[10px] bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {state.error}
        </p>
      ) : null}

      <div className="mt-4 space-y-4">
        <div>
          <label htmlFor="pay-name" className="text-sm font-medium text-secondary-foreground">Full name</label>
          <input id="pay-name" name="fullName" autoComplete="name" required
            placeholder="Your full name" disabled={soldOut}
            className={`${inputClass} disabled:bg-muted`} />
        </div>
        <div>
          <label htmlFor="pay-email" className="text-sm font-medium text-secondary-foreground">Email</label>
          <input id="pay-email" name="email" type="email" autoComplete="email" required
            placeholder="you@example.com" disabled={soldOut}
            className={`${inputClass} disabled:bg-muted`} />
        </div>
        <div>
          <label htmlFor="pay-phone" className="text-sm font-medium text-secondary-foreground">
            Phone <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="pay-phone" name="phone" type="tel" autoComplete="tel"
            placeholder="+91 …" disabled={soldOut}
            className={`${inputClass} disabled:bg-muted`} />
        </div>
      </div>

      <button
        type="submit"
        disabled={soldOut || pending}
        className="mt-5 w-full rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-[#9db8a8]"
      >
        {soldOut
          ? "Sold out"
          : pending
            ? "Redirecting to PayPal…"
            : `Pay ${formatPrice(event)} with PayPal`}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        You will be redirected to PayPal to complete payment. Your seat is
        confirmed only after PayPal verifies the payment.
      </p>
    </form>
  );
}
