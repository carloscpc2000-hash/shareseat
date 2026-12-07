"use client";

import { useActionState, useState } from "react";
import { bookTripAction } from "@/lib/actions/trips";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";
import { formatEuro } from "@/lib/format";

const PLATFORM_FEE_PERCENT = 10;

export function BookingForm({
  tripId,
  maxSeats,
  pricePerSeat,
}: {
  tripId: string;
  maxSeats: number;
  pricePerSeat: number;
}) {
  const [state, formAction] = useActionState(bookTripAction, undefined);
  const [seats, setSeats] = useState(1);

  const baseTotal = pricePerSeat * seats;
  const fee = Math.round(baseTotal * (PLATFORM_FEE_PERCENT / 100) * 100) / 100;
  const total = baseTotal + fee;

  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="tripId" value={tripId} />
      <FormError message={state?.error} />
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium text-foreground/70">Seats</span>
          <input
            type="number"
            name="seats"
            min={1}
            max={maxSeats}
            value={seats}
            onChange={(e) => setSeats(Math.max(1, Math.min(maxSeats, Number(e.target.value) || 1)))}
            className="w-24 rounded-md border border-border-subtle px-3 py-2 text-sm"
          />
        </label>
        <SubmitButton pendingText="Redirecting to payment…">Book &amp; pay</SubmitButton>
      </div>
      <p className="text-xs text-foreground/60">
        {formatEuro(baseTotal)} to the driver + {formatEuro(fee)} ShareSeat service fee ={" "}
        <strong>{formatEuro(total)}</strong> total, paid securely by card on the next screen.
      </p>
    </form>
  );
}
