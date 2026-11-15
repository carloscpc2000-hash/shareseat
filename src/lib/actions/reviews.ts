"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validation";

export type ActionResult = { error?: string; success?: boolean } | undefined;

export async function submitReviewAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in to leave a review." };
  }

  const parsed = reviewSchema.safeParse({
    tripId: formData.get("tripId"),
    rateeId: formData.get("rateeId"),
    score: formData.get("score"),
    comment: formData.get("comment"),
  });
  if (!parsed.success) {
    return { error: "Please provide a valid rating." };
  }
  if (parsed.data.rateeId === session.user.id) {
    return { error: "You can't review yourself." };
  }

  try {
    await prisma.review.create({
      data: {
        tripId: parsed.data.tripId,
        raterId: session.user.id,
        rateeId: parsed.data.rateeId,
        score: parsed.data.score,
        comment: parsed.data.comment || null,
      },
    });
  } catch {
    return { error: "You've already reviewed this person for this trip." };
  }

  revalidatePath(`/trips/${parsed.data.tripId}`);
  revalidatePath(`/profile/${parsed.data.rateeId}`);
  return { success: true };
}
