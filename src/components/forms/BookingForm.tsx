"use client";

import { useActionState } from "react";
import { bookTripAction } from "@/lib/actions/trips";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormError";

export function BookingForm({ tripId, maxSeats }: { tripId: string; maxSeats: number }) {
  const [state, formAction] = useActionState(bookTripAction, undefined);

  if (state?.success) {
    return <FormSuccess message="Seat booked! You can now message the driver." />;
  }

  return (
    <form action={formAction} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="tripId" value={tripId} />
      <FormError message={state?.error} />
      <label className="flex flex-col text-sm">
        <span className="mb-1 font-medium text-foreground/70">Seats</span>
        <input
          type="number"
          name="seats"
          min={1}
          max={maxSeats}
          defaultValue={1}
          className="w-24 rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <SubmitButton pendingText="Booking…">Book seat</SubmitButton>
    </form>
  );
}
