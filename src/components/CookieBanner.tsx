"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { saveCookieConsent } from "@/lib/actions/consent";
import { COOKIE_POLICY_VERSION } from "@/lib/legal-constants";

const STORAGE_KEY = "cookieConsent";
const SIX_MONTHS_MS = 1000 * 60 * 60 * 24 * 30 * 6;

type StoredConsent = {
  categories: { necessary: true; analytics: boolean; marketing: boolean };
  timestamp: number;
  version: string;
};

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredConsent;
  } catch {
    return null;
  }
}

function needsPrompt(stored: StoredConsent | null): boolean {
  if (!stored) return true;
  if (stored.version !== COOKIE_POLICY_VERSION) return true;
  if (Date.now() - stored.timestamp > SIX_MONTHS_MS) return true;
  return false;
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    // localStorage only exists in the browser, so this has to run post-mount
    // rather than during the initial (possibly server) render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(needsPrompt(readStoredConsent()));
  }, []);

  function persist(categories: StoredConsent["categories"]) {
    const stored: StoredConsent = {
      categories,
      timestamp: Date.now(),
      version: COOKIE_POLICY_VERSION,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Private browsing / storage disabled: consent still applies for this visit.
    }
    saveCookieConsent(categories).catch(() => {
      // Not signed in, or request failed — localStorage copy is still authoritative client-side.
    });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border-subtle bg-white px-4 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] sm:px-6">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-foreground/80">
          We use cookies that are strictly necessary to run {""}
          {`this site, plus optional analytics and marketing cookies — only with your consent, as required under Ireland's`}{" "}
          ePrivacy Regulations (S.I. No. 336/2011). See our{" "}
          <Link href="/legal/cookies" className="underline hover:text-brand-dark">
            Cookie Policy
          </Link>{" "}
          for details.
        </p>

        {showPreferences && (
          <div className="mt-3 space-y-2 rounded-md border border-border-subtle bg-surface p-3 text-sm">
            <label className="flex items-center justify-between gap-3">
              <span>
                <strong>Necessary</strong> — required for login and core features. Always on.
              </span>
              <input type="checkbox" checked disabled aria-label="Necessary cookies (always on)" />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span>
                <strong>Analytics</strong> — helps us understand how the site is used.
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                aria-label="Analytics cookies"
              />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span>
                <strong>Marketing</strong> — used to measure the effectiveness of our campaigns.
              </span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                aria-label="Marketing cookies"
              />
            </label>
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => persist({ necessary: true, analytics: true, marketing: true })}
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => persist({ necessary: true, analytics: false, marketing: false })}
            className="rounded-md border border-brand px-4 py-2 text-sm font-medium text-brand hover:bg-brand-light"
          >
            Reject non-essential
          </button>
          {showPreferences ? (
            <button
              type="button"
              onClick={() => persist({ necessary: true, analytics, marketing })}
              className="rounded-md px-4 py-2 text-sm font-medium text-foreground/80 underline hover:text-brand-dark"
            >
              Save preferences
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowPreferences(true)}
              className="rounded-md px-4 py-2 text-sm font-medium text-foreground/80 underline hover:text-brand-dark"
            >
              Manage preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
