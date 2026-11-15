import { LEGAL } from "@/lib/legal-constants";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Terms of Service</h1>
      <p className="mt-2 text-sm text-foreground/50">Last updated: 15 November 2026</p>

      <p className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
        Placeholder notice: company identity fields below ({LEGAL.companyName}, CRO {LEGAL.croNumber}
        , {LEGAL.registeredAddress}, {LEGAL.contactEmail}) must be filled in with the real trading
        entity before this site goes live.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">1. Who we are</h2>
      <p className="mt-3 text-foreground/80">
        {LEGAL.brandName} is operated by {LEGAL.companyName}, a company registered in Ireland
        (CRO No. {LEGAL.croNumber}), with its registered office at {LEGAL.registeredAddress}. You
        can contact us at {LEGAL.contactEmail}.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">2. What ShareSeat is</h2>
      <p className="mt-3 text-foreground/80">
        ShareSeat is an online intermediary platform that lets drivers publish lift-sharing trips
        (one-off or recurring commutes) and lets passengers find and book a seat on those trips.
        ShareSeat is <strong>not</strong> a transport operator, carrier, taxi service or SPSV
        operator, and does not itself provide any journey. The contract for a shared trip is
        between the driver and the passenger(s); ShareSeat is not a party to it.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">3. Cost-sharing only</h2>
      <p className="mt-3 text-foreground/80">
        Trips published on ShareSeat must be on a cost-sharing basis only: the total amount a
        driver collects from passengers for a trip must not exceed the reasonable estimated cost
        of that trip (fuel, tolls and similar running costs), and drivers must not make a profit.
        This reflects the exemption from SPSV (taxi) licensing available under Irish law for
        genuine lift-sharing. ShareSeat enforces a price cap in the publishing flow based on this
        rule. See{" "}
        <a href="/safety-regulation" className="underline">
          Safety &amp; regulation
        </a>{" "}
        for more detail. Attempting to use the platform to run an unlicensed commercial passenger
        service is a breach of these Terms and may be reported to the relevant authorities.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">4. Eligibility</h2>
      <p className="mt-3 text-foreground/80">
        You must be at least 18 years old to create an account. Drivers must hold a valid, full
        driving licence for the vehicle they use and must confirm, each time they publish a trip,
        that their motor insurance covers carrying passengers on a cost-sharing basis. ShareSeat
        relies on these self-certifications and does not independently verify driving licences,
        insurance policies or vehicle roadworthiness.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">5. Bookings, cancellations and payment</h2>
      <p className="mt-3 text-foreground/80">
        ShareSeat does not process payments between drivers and passengers; payment for a trip is
        arranged directly between the two of you. Either party may cancel a booking before
        departure through the platform. Repeated late cancellations or no-shows may be reported
        and can lead to account restrictions.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">6. Reviews and conduct</h2>
      <p className="mt-3 text-foreground/80">
        After a trip, drivers and passengers may leave a star rating and review of each other.
        Reviews must be honest and relate to your actual experience. Any trip or user profile can
        be reported using the &quot;Report&quot; action; reports are reviewed by our moderation
        team.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">7. Liability</h2>
      <p className="mt-3 text-foreground/80">
        ShareSeat provides the platform &quot;as is&quot; and is not responsible for the conduct
        of drivers or passengers, the condition of any vehicle, or what happens during a trip
        arranged through the platform. To the maximum extent permitted by Irish law, our liability
        to you is limited to direct losses arising from our own negligence or breach of these
        Terms, and we exclude liability for indirect or consequential losses. Nothing in these
        Terms limits liability that cannot be limited under Irish law, including liability for
        death or personal injury caused by negligence, or for fraud.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">8. Complaints and disputes</h2>
      <p className="mt-3 text-foreground/80">
        If something goes wrong, contact us first at {LEGAL.contactEmail}. Consumer complaints
        about the platform may also be referred to the Competition and Consumer Protection
        Commission (CCPC). These Terms are governed by the laws of Ireland, and the courts of
        Ireland have exclusive jurisdiction over any dispute, without prejudice to any mandatory
        consumer-protection rights you have in your country of residence.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">9. Changes to these Terms</h2>
      <p className="mt-3 text-foreground/80">
        We may update these Terms from time to time. We&apos;ll post the updated version here with
        a new &quot;Last updated&quot; date.
      </p>
    </div>
  );
}
