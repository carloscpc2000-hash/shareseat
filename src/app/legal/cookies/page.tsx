import { COOKIE_POLICY_VERSION } from "@/lib/legal-constants";

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Cookie Policy</h1>
      <p className="mt-2 text-sm text-foreground/50">Policy version: {COOKIE_POLICY_VERSION}</p>

      <p className="mt-4 text-foreground/80">
        This policy explains how ShareSeat uses cookies and similar technologies, in line with
        Ireland&apos;s ePrivacy Regulations (S.I. No. 336/2011) and the guidance of the Data
        Protection Commission.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Categories we use</h2>
      <div className="mt-4 space-y-4">
        <div className="rounded-md border border-border-subtle p-4">
          <p className="font-semibold text-foreground">Necessary (always on)</p>
          <p className="mt-1 text-sm text-foreground/70">
            Required to log you in, keep you logged in, and remember your cookie choices. The
            site can&apos;t work properly without these, so they don&apos;t require consent.
          </p>
        </div>
        <div className="rounded-md border border-border-subtle p-4">
          <p className="font-semibold text-foreground">Analytics (optional)</p>
          <p className="mt-1 text-sm text-foreground/70">
            Help us understand how the site is used so we can improve it. Only set if you opt in.
          </p>
        </div>
        <div className="rounded-md border border-border-subtle p-4">
          <p className="font-semibold text-foreground">Marketing (optional)</p>
          <p className="mt-1 text-sm text-foreground/70">
            Used to measure the effectiveness of our own campaigns. Only set if you opt in.
          </p>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Your choices</h2>
      <p className="mt-3 text-foreground/80">
        When you first visit the site, a banner lets you accept all cookies, reject all
        non-essential cookies, or choose preferences category by category — rejecting is just as
        easy as accepting. You can change your mind at any time by clearing your browser&apos;s
        site data for this page, which will show the banner again. If you&apos;re signed in, we
        also keep a record of your choice and the policy version you agreed to, so we can show you
        what you consented to if you ask.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">How long consent lasts</h2>
      <p className="mt-3 text-foreground/80">
        We ask again after six months, or sooner if this policy changes in a way that affects
        what cookies are used.
      </p>
    </div>
  );
}
