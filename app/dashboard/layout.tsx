import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ComponentType } from "react";

import { getCurrentUser } from "@/lib/auth";
import { resolveActiveOrganization, setActiveOrganizationCookie } from "@/lib/db/org-context";
import { getMyOrganizations } from "@/lib/db/queries";
import { SignOutButton } from "@/components/sign-out-button";
import NavLink from "@/components/nav-link";
import {
  CalendarIcon,
  HomeIcon,
  LogoMark,
  PlusIcon,
  TicketIcon,
} from "@/components/icons";

type NavItem = {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

const nav: NavItem[] = [
  { href: "/dashboard", label: "Overview", Icon: HomeIcon },
  { href: "/dashboard/events", label: "Events", Icon: CalendarIcon },
  { href: "/dashboard/events/new", label: "Create event", Icon: PlusIcon },
  { href: "/events", label: "Public events", Icon: TicketIcon },
];

async function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const memberships = await getMyOrganizations(user.id);
  const active = await resolveActiveOrganization(memberships);

  const displayName =
    (user.user_metadata?.full_name as string | undefined) ?? user.email ?? "Organiser";
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-background lg:flex">
      <aside className="border-b border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-2">
            <LogoMark />
            <span className="text-[17px] font-medium text-foreground">
              p12Vizha
            </span>
          </Link>
          <div className="lg:hidden">
            <SignOutButton />
          </div>
        </div>

        <div className="px-5 pb-4">
          {active ? (
            <div className="rounded-2xl bg-background p-4 ring-1 ring-border">
              <p className="truncate text-sm font-medium text-foreground">
                {active.organization.name}
              </p>
              <p className="text-xs capitalize text-muted-foreground">
                {active.role} · {active.organization.slug}
              </p>
              {memberships.length > 1 ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {memberships.map((membership) => (
                    <form
                      key={membership.organization.id}
                      action={async () => {
                        "use server";
                        await setActiveOrganizationCookie(membership.organization.id);
                        redirect("/dashboard");
                      }}
                    >
                      <button
                        type="submit"
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition-colors duration-150 ${
                          membership.organization.id === active.organization.id
                            ? "bg-primary text-white ring-primary/30"
                            : "bg-card text-secondary-foreground ring-border hover:ring-[#d6cdbe]"
                        }`}
                      >
                        {membership.organization.name}
                      </button>
                    </form>
                  ))}
                </div>
              ) : null}
              <Link
                href="/dashboard/organizations/new"
                className="mt-2.5 inline-block text-xs font-medium text-primary hover:text-primary-hover"
              >
                + New organisation
              </Link>
            </div>
          ) : (
            <Link
              href="/dashboard/organizations/new"
              className="block rounded-2xl bg-accent p-4 text-sm font-medium text-primary ring-1 ring-primary/30 transition-colors duration-150 hover:bg-accent"
            >
              Create your organisation →
            </Link>
          )}
        </div>

        <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-col lg:overflow-visible">
          {nav.map(({ href, label, Icon }) => (
            <NavLink
              key={href}
              href={href}
              label={label}
              icon={<Icon className="h-4 w-4 text-muted-foreground" />}
            />
          ))}
        </nav>

        <div className="mt-auto hidden items-center gap-3 border-t border-border px-5 py-4 lg:flex">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-medium text-primary">
            {initials || "EP"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{displayName}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
          <SignOutButton />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm font-medium text-secondary-foreground">
              {active ? active.organization.name : "Organiser dashboard"}
            </p>
            <Link
              href="/dashboard/events/new"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-primary px-3 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover"
            >
              <PlusIcon className="h-4 w-4" /> New event
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Loading dashboard…
        </div>
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
