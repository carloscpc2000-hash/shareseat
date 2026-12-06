"use client";

import { useActionState, useMemo, useState } from "react";
import { createTripAction } from "@/lib/actions/trips";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";
import { TownInput } from "@/components/forms/TownInput";
import { TripMapLoader } from "@/components/TripMapLoader";
import type { Town } from "@/lib/irish-towns";
import { maxPricePerSeat } from "@/lib/pricing";

const WEEKDAYS = [
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
  { value: 0, label: "Sun" },
];

export function TripForm() {
  const [state, formAction] = useActionState(createTripAction, undefined);
  const [isRecurring, setIsRecurring] = useState(false);
  const [seatsTotal, setSeatsTotal] = useState(3);
  const [estimatedTripCost, setEstimatedTripCost] = useState(20);
  const [originTown, setOriginTown] = useState<Town | null>(null);
  const [destinationTown, setDestinationTown] = useState<Town | null>(null);

  const cap = useMemo(
    () => maxPricePerSeat(estimatedTripCost, seatsTotal),
    [estimatedTripCost, seatsTotal]
  );

  return (
    <form action={formAction} className="space-y-5">
      <FormError message={state?.error} />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-foreground/70">From</span>
          <TownInput name="origin" required placeholder="e.g. Cork" onSelect={setOriginTown} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-foreground/70">To</span>
          <TownInput
            name="destination"
            required
            placeholder="e.g. Dublin"
            onSelect={setDestinationTown}
          />
        </label>
      </div>

      {(originTown || destinationTown) && (
        <TripMapLoader
          routes={[
            {
              origin: originTown ?? destinationTown!,
              destination: originTown && destinationTown ? destinationTown : undefined,
            },
          ]}
          height={240}
        />
      )}

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">
          Departure date &amp; time
        </span>
        <input
          type="datetime-local"
          name="departureAt"
          required
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm sm:w-64"
        />
      </label>

      <div className="rounded-md border border-border-subtle p-3">
        <label className="flex items-center gap-2 text-sm font-medium text-foreground/80">
          <input
            type="checkbox"
            name="isRecurring"
            checked={isRecurring}
            onChange={(e) => setIsRecurring(e.target.checked)}
          />
          This is a recurring commute (e.g. home to work)
        </label>
        {isRecurring && (
          <div className="mt-3 flex flex-wrap gap-3">
            {WEEKDAYS.map((day) => (
              <label key={day.value} className="flex items-center gap-1 text-sm">
                <input type="checkbox" name="recurrenceDays" value={day.value} />
                {day.label}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-foreground/70">Seats available</span>
          <input
            type="number"
            name="seatsTotal"
            min={1}
            max={8}
            required
            value={seatsTotal}
            onChange={(e) => setSeatsTotal(Number(e.target.value) || 1)}
            className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-foreground/70">
            Estimated trip cost (€) — fuel, tolls, etc.
          </span>
          <input
            type="number"
            name="estimatedTripCost"
            min={0.5}
            step="0.5"
            required
            value={estimatedTripCost}
            onChange={(e) => setEstimatedTripCost(Number(e.target.value) || 0)}
            className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Price per seat (€)</span>
        <input
          type="number"
          name="pricePerSeat"
          min={0}
          step="0.5"
          required
          max={cap}
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm sm:w-48"
        />
        <span className="mt-1 block text-xs text-foreground/60">
          Maximum allowed for this trip:{" "}
          <strong className="text-brand-dark">€{cap.toFixed(2)}</strong> per seat (your estimated
          cost ÷ seats). ShareSeat enforces this so the trip stays within Ireland&apos;s
          cost-sharing exemption — see{" "}
          <a href="/safety-regulation" className="underline">
            Safety &amp; regulation
          </a>
          .
        </span>
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Notes (optional)</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Pick-up point, luggage space, pets, music preferences…"
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>

      <div className="space-y-2 rounded-md border border-border-subtle bg-surface p-3 text-sm">
        <label className="flex items-start gap-2">
          <input type="checkbox" name="licenceConfirmed" required className="mt-0.5" />
          <span>I confirm I hold a valid full driving licence for this vehicle.</span>
        </label>
        <label className="flex items-start gap-2">
          <input type="checkbox" name="insuranceConfirmed" required className="mt-0.5" />
          <span>
            I confirm my motor insurance is valid and covers carrying passengers on a
            cost-sharing basis.
          </span>
        </label>
      </div>

      <SubmitButton pendingText="Publishing…">Publish trip</SubmitButton>
    </form>
  );
}
