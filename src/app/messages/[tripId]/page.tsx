import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/format";
import { MessageForm } from "@/components/forms/MessageForm";

export default async function MessagesPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const { tripId } = await params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const trip = await prisma.trip.findUnique({
    where: { id: tripId },
    include: {
      driver: true,
      bookings: { where: { status: { not: "CANCELLED" } } },
      messages: { include: { sender: true }, orderBy: { createdAt: "asc" } },
    },
  });
  if (!trip) notFound();

  const isDriver = trip.driverId === session.user.id;
  const isPassenger = trip.bookings.some((b) => b.passengerId === session.user.id);
  if (!isDriver && !isPassenger) {
    redirect(`/trips/${trip.id}`);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link href={`/trips/${trip.id}`} className="text-sm text-brand-dark underline">
        ← Back to trip
      </Link>
      <h1 className="mt-2 text-xl font-bold text-foreground">
        {trip.origin} → {trip.destination}
      </h1>

      <div className="mt-6 space-y-3">
        {trip.messages.length === 0 ? (
          <p className="text-sm text-foreground/50">No messages yet. Say hello!</p>
        ) : (
          trip.messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-sm rounded-lg p-3 text-sm ${
                message.senderId === session.user.id
                  ? "ml-auto bg-brand text-white"
                  : "bg-surface text-foreground"
              }`}
            >
              <p className="text-xs opacity-70">
                {message.sender.name} · {formatDateTime(message.createdAt)}
              </p>
              <p className="mt-1">{message.body}</p>
            </div>
          ))
        )}
      </div>

      <MessageForm tripId={trip.id} />
    </div>
  );
}
