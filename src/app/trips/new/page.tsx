import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TripForm } from "@/components/forms/TripForm";

export default async function NewTripPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Publish a trip</h1>
      <p className="mt-2 text-sm text-foreground/70">
        Set your route, your seats, and an honest estimate of the trip&apos;s cost. We&apos;ll
        cap the price per seat automatically.
      </p>
      <div className="mt-6">
        <TripForm />
      </div>
    </div>
  );
}
