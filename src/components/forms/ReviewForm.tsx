"use client";

import { useActionState } from "react";
import { submitReviewAction } from "@/lib/actions/reviews";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormError";

export function ReviewForm({
  tripId,
  rateeId,
  rateeName,
}: {
  tripId: string;
  rateeId: string;
  rateeName: string;
}) {
  const [state, formAction] = useActionState(submitReviewAction, undefined);

  if (state?.success) {
    return <FormSuccess message={`Thanks for reviewing ${rateeName}!`} />;
  }

  return (
    <form action={formAction} className="space-y-3 rounded-md border border-border-subtle p-3">
      <input type="hidden" name="tripId" value={tripId} />
      <input type="hidden" name="rateeId" value={rateeId} />
      <FormError message={state?.error} />
      <p className="text-sm font-medium text-foreground/80">Rate {rateeName}</p>
      <div className="flex gap-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="flex items-center gap-1 text-sm">
            <input type="radio" name="score" value={n} required />
            {n}
          </label>
        ))}
      </div>
      <textarea
        name="comment"
        rows={2}
        placeholder="Optional comment"
        className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
      />
      <SubmitButton pendingText="Submitting…">Submit review</SubmitButton>
    </form>
  );
}
