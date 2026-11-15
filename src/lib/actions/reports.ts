"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { reportSchema } from "@/lib/validation";

export type ActionResult = { error?: string; success?: boolean } | undefined;

/**
 * "Report this trip/user" is the Digital Services Act notice-and-action
 * mechanism for this platform: any visitor can flag a listing or a user,
 * and it lands in the moderation queue at /admin/reports.
 */
export async function submitReportAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();

  const parsed = reportSchema.safeParse({
    targetType: formData.get("targetType"),
    tripId: formData.get("tripId") || undefined,
    targetUserId: formData.get("targetUserId") || undefined,
    reason: formData.get("reason"),
    details: formData.get("details"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please fill in the report form." };
  }

  await prisma.report.create({
    data: {
      reporterId: session?.user?.id ?? null,
      targetType: parsed.data.targetType,
      tripId: parsed.data.targetType === "TRIP" ? parsed.data.tripId : null,
      targetUserId: parsed.data.targetType === "USER" ? parsed.data.targetUserId : null,
      reason: parsed.data.reason,
      details: parsed.data.details || null,
    },
  });

  revalidatePath("/admin/reports");
  return { success: true };
}

export async function markReportReviewedAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const reportId = formData.get("reportId");
  if (typeof reportId !== "string") {
    return { error: "Invalid report." };
  }
  await prisma.report.update({ where: { id: reportId }, data: { status: "REVIEWED" } });
  revalidatePath("/admin/reports");
  return { success: true };
}
