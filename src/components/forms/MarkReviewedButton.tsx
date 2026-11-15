"use client";

import { useActionState } from "react";
import { markReportReviewedAction } from "@/lib/actions/reports";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function MarkReviewedButton({ reportId }: { reportId: string }) {
  const [, formAction] = useActionState(markReportReviewedAction, undefined);

  return (
    <form action={formAction}>
      <input type="hidden" name="reportId" value={reportId} />
      <SubmitButton pendingText="Updating…" variant="secondary">
        Mark reviewed
      </SubmitButton>
    </form>
  );
}
