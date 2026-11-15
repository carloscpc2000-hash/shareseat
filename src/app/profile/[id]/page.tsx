import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getUserRatingSummary } from "@/lib/reviews";
import { formatDateTime } from "@/lib/format";
import { StarRating } from "@/components/StarRating";
import { ReportForm } from "@/components/forms/ReportForm";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, bio: true, createdAt: true },
  });
  if (!user) notFound();

  const [rating, reviews] = await Promise.all([
    getUserRatingSummary(user.id),
    prisma.review.findMany({
      where: { rateeId: user.id },
      include: { rater: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
      <p className="mt-1 text-sm text-foreground/60">
        Member since {formatDateTime(user.createdAt)}
      </p>
      <div className="mt-2">
        <StarRating score={rating.score} count={rating.count} />
      </div>

      {user.bio && <p className="mt-4 text-foreground/80">{user.bio}</p>}

      <h2 className="mt-8 text-lg font-semibold text-foreground">Reviews</h2>
      {reviews.length === 0 ? (
        <p className="mt-2 text-sm text-foreground/60">No reviews yet.</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-md border border-border-subtle p-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{review.rater.name}</span>
                <span className="text-amber-500">{"★".repeat(review.score)}</span>
              </div>
              {review.comment && <p className="mt-1 text-foreground/70">{review.comment}</p>}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 border-t border-border-subtle pt-4">
        <ReportForm targetType="USER" targetUserId={user.id} />
      </div>
    </div>
  );
}
