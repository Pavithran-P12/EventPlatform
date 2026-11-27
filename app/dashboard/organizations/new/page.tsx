import { Suspense } from "react";

import CreateOrganizationForm from "@/app/dashboard/organizations/create-organization-form";

export default function NewOrganizationPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-foreground">
        Create your organisation
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Organisations own events, members, and registrations. You can create
        more later and switch between them.
      </p>
      <div className="mt-6 rounded-2xl bg-card p-6 border border-border">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
          <CreateOrganizationForm />
        </Suspense>
      </div>
    </div>
  );
}
