"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { COOKIE_POLICY_VERSION } from "@/lib/legal-constants";

export type CookieCategories = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

/**
 * Persists cookie consent for a signed-in user so there's an auditable record
 * (DPC guidance: be able to show what was agreed, when, under which policy
 * version). Anonymous visitors' consent lives only in their browser's
 * localStorage — see CookieBanner.tsx.
 */
export async function saveCookieConsent(categories: CookieCategories) {
  const session = await auth();
  if (!session?.user?.id) return;

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      consentCategories: JSON.stringify(categories),
      consentAt: new Date(),
      consentVersion: COOKIE_POLICY_VERSION,
    },
  });
}
