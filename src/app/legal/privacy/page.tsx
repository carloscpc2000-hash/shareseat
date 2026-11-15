import { LEGAL } from "@/lib/legal-constants";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Privacy Policy</h1>
      <p className="mt-2 text-sm text-foreground/50">Last updated: 15 November 2026</p>

      <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
        Placeholder notice: fill in {LEGAL.companyName}, {LEGAL.registeredAddress} and{" "}
        {LEGAL.dataProtectionEmail} with real details before going live.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">1. Who is responsible for your data</h2>
      <p className="mt-3 text-foreground/80">
        {LEGAL.companyName}, {LEGAL.registeredAddress}, is the data controller for personal data
        processed through {LEGAL.brandName}, under the EU General Data Protection Regulation
        (GDPR) and Ireland&apos;s Data Protection Acts 2018. For any data protection query, contact{" "}
        {LEGAL.dataProtectionEmail}.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">2. What we collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
        <li>Account data: name, email, phone (optional), date of birth, password (hashed).</li>
        <li>Profile data you choose to add: bio, photo.</li>
        <li>
          Trip data: routes, dates, seats, estimated cost and price per seat, and your
          self-certifications about licence and insurance.
        </li>
        <li>Booking, messaging and review data created while using the platform.</li>
        <li>Reports you file, or that are filed about you.</li>
        <li>Cookie consent choices and the date/version they were given — see our Cookie Policy.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-foreground">3. Why we process it, and our legal basis</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
        <li>
          <strong>To provide the service</strong> (creating your account, publishing/booking
          trips, messaging, reviews) — necessary to perform our contract with you.
        </li>
        <li>
          <strong>To keep the platform safe</strong> (handling reports, enforcing the
          cost-sharing cap, moderation) — our legitimate interest, balanced against your rights.
        </li>
        <li>
          <strong>Optional analytics and marketing cookies</strong> — only with your consent,
          which you can withdraw at any time. See our Cookie Policy.
        </li>
        <li>
          <strong>Legal compliance</strong> — where we must keep or disclose data to meet a legal
          obligation.
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-foreground">4. Who we share it with</h2>
      <p className="mt-3 text-foreground/80">
        Your name, rating and trip details are visible to other users as needed to arrange a
        shared trip (e.g. a passenger sees the driver&apos;s name and rating; a driver sees who
        booked a seat). We do not sell personal data. We may share data with service providers
        who help us run the platform (e.g. hosting), under contracts that protect your data, or
        with authorities where required by law.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">5. How long we keep it</h2>
      <p className="mt-3 text-foreground/80">
        We keep account and trip data for as long as your account is active, and for a limited
        period afterwards where needed to resolve disputes, handle reports, or meet legal
        obligations. Cookie consent records are kept for up to the lifetime of that consent
        (re-confirmed at least every six months).
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">6. Your rights</h2>
      <p className="mt-3 text-foreground/80">Under the GDPR, you have the right to:</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
        <li>access the personal data we hold about you;</li>
        <li>have inaccurate data corrected;</li>
        <li>ask us to erase your data, subject to any legal reason we may need to keep it;</li>
        <li>receive your data in a portable format;</li>
        <li>object to, or ask us to restrict, certain processing;</li>
        <li>withdraw consent for analytics/marketing cookies at any time.</li>
      </ul>
      <p className="mt-3 text-foreground/80">
        To exercise any of these rights, contact {LEGAL.dataProtectionEmail}. You also have the
        right to complain to Ireland&apos;s Data Protection Commission (dataprotection.ie) if you
        believe we have not handled your data properly.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">7. Children</h2>
      <p className="mt-3 text-foreground/80">
        ShareSeat is only for people aged 18 and over, and we do not knowingly collect personal
        data from children.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">8. International transfers</h2>
      <p className="mt-3 text-foreground/80">
        Where any service provider we use stores data outside the EEA, we ensure an appropriate
        safeguard is in place (such as the European Commission&apos;s Standard Contractual
        Clauses).
      </p>
    </div>
  );
}
