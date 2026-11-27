"use client";

import { useActionState } from "react";

import {
  createOrganizationAction,
  type ActionState,
} from "@/app/dashboard/organizations/actions";

const initialState: ActionState = {};

export default function CreateOrganizationForm() {
  const [state, formAction, pending] = useActionState(
    createOrganizationAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error ? (
        <p role="alert" className="rounded-[10px] bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {state.error}
        </p>
      ) : null}
      <div>
        <label htmlFor="org-name" className="text-sm font-medium text-secondary-foreground">
          Organisation name
        </label>
        <input
          id="org-name"
          name="name"
          required
          minLength={2}
          maxLength={120}
          placeholder="e.g. Aurora Tech Society"
          className="mt-1.5 w-full rounded-[10px] border border-[#d6cdbe] bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
        />
      </div>
      <div>
        <label htmlFor="org-description" className="text-sm font-medium text-secondary-foreground">
          Description <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="org-description"
          name="description"
          rows={3}
          maxLength={2000}
          placeholder="What does your organisation run?"
          className="mt-1.5 w-full rounded-[10px] border border-[#d6cdbe] bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create organisation"}
      </button>
    </form>
  );
}
