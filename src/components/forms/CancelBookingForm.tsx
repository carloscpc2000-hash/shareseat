"use client";

import { useActionState } from "react";
import { cancelBookingAction } from "@/lib/actions/trips";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";

export function CancelBookingForm({ bookingId }: { bookingId: string }) {
  const [state, formAction] = useActionState(cancelBookingAction, undefined);

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input type="hidden" name="bookingId" value={bookingId} />
      <SubmitButton pendingText="Cancelling & refunding…" variant="danger">
        Cancel booking (refunds automatically)
      </SubmitButton>
      <FormError message={state?.error} />
    </form>
  );
}
