import { prisma } from "@/lib/prisma";

export async function getUserRatingSummary(userId: string) {
  const reviews = await prisma.review.findMany({
    where: { rateeId: userId },
    select: { score: true },
  });
  const count = reviews.length;
  const score = count === 0 ? 0 : reviews.reduce((sum, r) => sum + r.score, 0) / count;
  return { score, count };
}
