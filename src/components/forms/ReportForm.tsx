"use client";

import { useActionState, useState } from "react";
import { submitReportAction } from "@/lib/actions/reports";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError, FormSuccess } from "@/components/ui/FormError";

export function ReportForm({
  targetType,
  tripId,
  targetUserId,
}: {
  targetType: "TRIP" | "USER";
  tripId?: string;
  targetUserId?: string;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState(submitReportAction, undefined);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-sm text-foreground/50 underline hover:text-red-600"
      >
        Report this {targetType === "TRIP" ? "trip" : "user"}
      </button>
    );
  }

  if (state?.success) {
    return <FormSuccess message="Thanks — our team will review this." />;
  }

  return (
    <form action={formAction} className="space-y-2 rounded-md border border-border-subtle bg-surface p-3">
      <input type="hidden" name="targetType" value={targetType} />
      {tripId && <input type="hidden" name="tripId" value={tripId} />}
      {targetUserId && <input type="hidden" name="targetUserId" value={targetUserId} />}
      <FormError message={state?.error} />
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">What&apos;s wrong?</span>
        <input
          name="reason"
          required
          placeholder="e.g. Misleading listing, unsafe behaviour…"
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-foreground/70">Details (optional)</span>
        <textarea
          name="details"
          rows={2}
          className="w-full rounded-md border border-border-subtle px-3 py-2 text-sm"
        />
      </label>
      <div className="flex gap-2">
        <SubmitButton pendingText="Sending…" variant="danger">
          Send report
        </SubmitButton>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm text-foreground/60 hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
