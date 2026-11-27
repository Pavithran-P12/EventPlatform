import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { getCurrentUser } from "@/lib/auth";
import { getActiveOrganization } from "@/lib/db/org-context";
import { getEventForOrg } from "@/lib/db/queries";
import { getEventRegistrationsWithPayments } from "@/lib/payments/queries";
import { formatMoney } from "@/lib/payments/helpers";
import {
  cancelRegistrationAction,
  refundRegistrationAction,
} from "@/app/dashboard/events/actions";
import ConfirmAction from "@/components/confirm-action";
import PageSkeleton from "@/components/page-skeleton";

const STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-accent text-primary ring-primary/20",
  pending_payment: "bg-[#fbf1dc] text-[#8a5300] ring-marigold/30",
  cancelled: "bg-muted text-muted-foreground ring-border",
  waitlisted: "bg-muted text-secondary-foreground ring-border",
};

const PAYMENT_STYLES: Record<string, string> = {
  paid: "bg-accent text-primary ring-primary/20",
  captured: "bg-accent text-primary ring-primary/20",
  pending: "bg-[#fbf1dc] text-[#8a5300] ring-marigold/30",
  initiated: "bg-[#fbf1dc] text-[#8a5300] ring-marigold/30",
  approved: "bg-[#fbf1dc] text-[#8a5300] ring-marigold/30",
  failed: "bg-red-50 text-red-700 ring-red-600/20",
  refunded: "bg-accent text-primary ring-primary/20",
  partially_refunded: "bg-accent text-primary ring-primary/20",
  cancelled: "bg-muted text-muted-foreground ring-border",
};

async function Participants({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const active = await getActiveOrganization(user.id);
  if (!active) redirect("/dashboard/organizations/new");
  const event = await getEventForOrg(active.organization.id, id);
  if (!event) notFound();
  const registrations = await getEventRegistrationsWithPayments(event.id);
  const activeCount = registrations.filter(
    (r) => r.registration_status !== "cancelled",
  ).length;
  const collectedCents = registrations
    .filter((r) => r.order_status === "paid")
    .reduce((sum, r) => sum + (r.amount_cents ?? 0), 0);

  return (
    <div>
      <Link href={`/dashboard/events/${event.id}`} className="text-sm font-medium text-primary hover:text-primary-hover">
        ← Back to event
      </Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-medium text-foreground">Participants</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {event.title} · {activeCount} active registration{activeCount === 1 ? "" : "s"}
            {event.capacity ? ` · capacity ${event.capacity}` : ""}
            {collectedCents > 0
              ? ` · ${formatMoney(collectedCents, event.currency)} collected`
              : ""}
          </p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-card border border-border">
        {registrations.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-medium text-secondary-foreground">No registrations yet</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
              Publish the event and share its public page — registrations will
              appear here in real time.
            </p>
            {event.status === "published" ? (
              <Link href={`/events/${event.slug}`} className="mt-4 inline-block rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover">
                Open public page
              </Link>
            ) : null}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border text-left text-sm">
              <thead>
                <tr className="text-[13px] text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Participant</th>
                  <th className="px-5 py-3 font-medium">Contact</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Payment</th>
                  <th className="px-5 py-3 font-medium">Registered</th>
                  <th className="px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {registrations.map((registration) => {
                  const paymentLabel =
                    registration.payment_status ?? registration.order_status;
                  return (
                  <tr key={registration.registration_id} className="hover:bg-muted/60">
                    <td className="px-5 py-3 font-medium text-foreground">{registration.full_name}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {registration.email}
                      {registration.phone ? <span className="block text-xs">{registration.phone}</span> : null}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${STATUS_STYLES[registration.registration_status]}`}>
                        {registration.registration_status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {paymentLabel ? (
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${PAYMENT_STYLES[paymentLabel] ?? PAYMENT_STYLES.pending}`}>
                          {paymentLabel.replace("_", " ")}
                          {registration.amount_cents !== null && registration.currency
                            ? ` · ${formatMoney(registration.amount_cents, registration.currency)}`
                            : ""}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">Free</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {new Date(registration.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-3">
                      {registration.order_status === "paid" ? (
                        <ConfirmAction
                          action={refundRegistrationAction}
                          fields={{ registrationId: registration.registration_id, eventId: event.id }}
                          triggerLabel="Refund"
                          triggerClassName="text-sm font-medium text-primary hover:text-primary-hover"
                          title="Refund this payment?"
                          description={`The full amount will be returned to ${registration.full_name} (${registration.email}) via PayPal, and their registration will be cancelled. This cannot be undone.`}
                          confirmLabel="Refund payment"
                          confirmClassName="bg-primary text-white hover:bg-primary-hover"
                        />
                      ) : registration.registration_status !== "cancelled" ? (
                        <ConfirmAction
                          action={cancelRegistrationAction}
                          fields={{ registrationId: registration.registration_id, eventId: event.id }}
                          triggerLabel="Cancel"
                          triggerClassName="text-sm font-medium text-red-600 hover:text-red-700"
                          title="Cancel this registration?"
                          description={`${registration.full_name} (${registration.email}) will lose their seat, which becomes available to others. This cannot be undone.`}
                          confirmLabel="Cancel registration"
                        />
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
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

export default function ParticipantsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton rows={6} />}>
      <Participants params={params} />
    </Suspense>
  );
}
