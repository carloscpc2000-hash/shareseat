import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/format";
import { MarkReviewedButton } from "@/components/forms/MarkReviewedButton";

export default async function AdminReportsPage() {
  const session = await auth();
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!session?.user?.email || session.user.email !== adminEmail) {
    redirect("/");
  }

  const reports = await prisma.report.findMany({
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
    include: { reporter: { select: { name: true, email: true } }, trip: true },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Moderation queue</h1>
      <p className="mt-2 text-sm text-foreground/60">
        Reports filed through the &quot;Report&quot; action on trips and profiles (Digital
        Services Act notice-and-action mechanism).
      </p>

      <div className="mt-6 space-y-3">
        {reports.length === 0 ? (
          <p className="text-sm text-foreground/60">No reports yet.</p>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              className={`rounded-md border p-4 text-sm ${
                report.status === "OPEN" ? "border-red-300 bg-red-50" : "border-border-subtle"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">
                  {report.targetType === "TRIP"
                    ? `Trip: ${report.trip ? `${report.trip.origin} → ${report.trip.destination}` : "deleted"}`
                    : `User: ${report.targetUserId}`}
                </span>
                <span className="text-xs text-foreground/50">{formatDateTime(report.createdAt)}</span>
              </div>
              <p className="mt-1 font-medium">{report.reason}</p>
              {report.details && <p className="mt-1 text-foreground/70">{report.details}</p>}
              <p className="mt-2 text-xs text-foreground/50">
                Reported by {report.reporter ? `${report.reporter.name} (${report.reporter.email})` : "an anonymous visitor"}
              </p>
              {report.status === "OPEN" && (
                <div className="mt-3">
                  <MarkReviewedButton reportId={report.id} />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
