"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/auth";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <FormError message={state?.error} />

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
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <SubmitButton pendingText="Logging in…" className="w-full">
        Log in
      </SubmitButton>
    </form>
  );
}
