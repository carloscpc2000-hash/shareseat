"use client";

import { useActionState } from "react";
import { sendMessageAction } from "@/lib/actions/messages";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { FormError } from "@/components/ui/FormError";

export function MessageForm({ tripId }: { tripId: string }) {
  const [state, formAction] = useActionState(sendMessageAction, undefined);

  return (
    <form action={formAction} className="mt-4 flex items-start gap-2">
      <input type="hidden" name="tripId" value={tripId} />
      <textarea
        name="body"
        required
        rows={2}
        placeholder="Write a message…"
        className="flex-1 rounded-md border border-border-subtle px-3 py-2 text-sm"
      />
      <SubmitButton pendingText="Sending…">Send</SubmitButton>
      {state?.error && <FormError message={state.error} />}
    </form>
  );
}
