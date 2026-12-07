"use client";

import { startDriverOnboardingAction } from "@/lib/actions/connect";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function StartOnboardingButton({ label }: { label: string }) {
  return (
    <form action={startDriverOnboardingAction}>
      <SubmitButton pendingText="Redirecting to Stripe…">{label}</SubmitButton>
    </form>
  );
}
