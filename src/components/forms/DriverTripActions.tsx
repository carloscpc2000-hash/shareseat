"use client";

import { useActionState } from "react";
import { completeTripAction, cancelTripAction } from "@/lib/actions/trips";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";

export function DriverTripActions({ tripId }: { tripId: string }) {
  const [completeState, completeAction] = useActionState(completeTripAction, undefined);
  const [cancelState, cancelAction] = useActionState(cancelTripAction, undefined);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <form action={completeAction}>
        <input type="hidden" name="tripId" value={tripId} />
        <SubmitButton pendingText="Updating…" variant="secondary">
          Mark trip as completed
        </SubmitButton>
      </form>
      <form action={cancelAction}>
        <input type="hidden" name="tripId" value={tripId} />
        <SubmitButton pendingText="Cancelling…" variant="danger">
          Cancel trip
        </SubmitButton>
      </form>
      <FormError message={completeState?.error ?? cancelState?.error} />
    </div>
  );
}
