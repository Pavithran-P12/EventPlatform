import Link from "next/link";

import { LogoMark } from "@/components/icons";
import { SignOutButton } from "@/components/sign-out-button";

export function SiteHeaderView({
  displayName,
}: {
  displayName: string | null;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-[17px] font-medium">
          <LogoMark />
          p12Vizha
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-secondary-foreground md:flex">
          <Link href="/events" className="transition-colors duration-150 hover:text-foreground">
            Discover events
          </Link>
          <Link href="/dashboard" className="transition-colors duration-150 hover:text-foreground">
            For organisers
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {displayName ? (
            <>
              <span className="hidden max-w-40 truncate text-sm text-muted-foreground sm:inline">
                {displayName}
              </span>
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
              >
                Dashboard
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-secondary-foreground transition-colors duration-150 hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
              >
                Organiser dashboard
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
