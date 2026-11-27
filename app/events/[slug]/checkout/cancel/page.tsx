import Link from "next/link";
import { Suspense } from "react";

import { UndoIcon } from "@/components/icons";
import { cancelPendingOrder, getOrderById } from "@/lib/payments/orders";

async function CancelContent({
  slug,
  orderId,
}: {
  slug: string;
  orderId: string | null;
}) {
  if (orderId) {
    const order = await getOrderById(orderId);
    if (order) await cancelPendingOrder(order);
  }
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl bg-card p-8 text-center border border-border">
        <UndoIcon className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-3 text-2xl font-medium text-foreground">
          Checkout cancelled
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You cancelled the PayPal checkout, so no payment was taken and your
          reserved seat was released. You can register again whenever you are
          ready.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={`/events/${slug}`}
            className="rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
          >
            Back to event
          </Link>
          <Link
            href="/events"
            className="rounded-[10px] bg-card px-4 py-2 text-sm font-medium text-secondary-foreground ring-1 ring-border hover:bg-muted/60"
          >
            Browse events
          </Link>
        </div>
      </div>
    </main>
  );
}

async function CancelPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  const { slug } = await params;
  const { order } = await searchParams;
  return <CancelContent slug={slug} orderId={order ?? null} />;
}

export default function CheckoutCancelPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ order?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-xl px-4 py-16">
          <p className="text-center text-sm text-muted-foreground">Cancelling…</p>
        </main>
      }
    >
      <CancelPage params={params} searchParams={searchParams} />
    </Suspense>
  );
}
