"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { messageSchema } from "@/lib/validation";

export type ActionResult = { error?: string; success?: boolean } | undefined;

export async function sendMessageAction(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Please log in to send a message." };
  }

  const parsed = messageSchema.safeParse({
    tripId: formData.get("tripId"),
    body: formData.get("body"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Message cannot be empty." };
  }

  const trip = await prisma.trip.findUnique({
    where: { id: parsed.data.tripId },
    include: { bookings: { where: { status: { not: "CANCELLED" } } } },
  });
  if (!trip) {
    return { error: "Trip not found." };
  }

  const isDriver = trip.driverId === session.user.id;
  const isPassenger = trip.bookings.some((b) => b.passengerId === session.user.id);
  if (!isDriver && !isPassenger) {
    return { error: "You need a booking on this trip to message the driver." };
  }

  await prisma.message.create({
    data: { tripId: trip.id, senderId: session.user.id, body: parsed.data.body },
  });

  revalidatePath(`/messages/${trip.id}`);
  return { success: true };
}
