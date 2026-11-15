"use client";

import { useActionState } from "react";
import { registerAction } from "@/lib/actions/auth";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";

export function RegisterForm() {
  const [state, formAction] = useActionState(registerAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <FormError message={state?.error} />

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Full name</span>
        <input
          name="name"
          required
          minLength={2}
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Email</span>
        <input
          type="email"
          name="email"
          required
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Password</span>
        <input
          type="password"
          name="password"
          required
          minLength={8}
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Date of birth</span>
        <input
          type="date"
          name="dateOfBirth"
          required
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
        <span className="mt-1 block text-xs text-foreground/50">
          You must be 18 or over to use ShareSeat.
        </span>
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Phone (optional)</span>
        <input
          name="phone"
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <p className="text-xs text-foreground/60">
        By signing up you agree to our{" "}
        <a href="/legal/terms" className="underline hover:text-brand-dark">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/legal/privacy" className="underline hover:text-brand-dark">
          Privacy Policy
        </a>
        .
      </p>

      <SubmitButton pendingText="Creating account…" className="w-full">
        Create account
      </SubmitButton>
    </form>
  );
}
