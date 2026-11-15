export default function SafetyRegulationPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Safety &amp; regulation in Ireland</h1>
      <p className="mt-3 text-foreground/70">
        This page explains, in plain English, the main Irish rules that shape how ShareSeat
        works. It is general information to help you understand the platform — it is{" "}
        <strong>not legal advice</strong>. If you need advice for your own situation, talk to a
        solicitor or contact the National Transport Authority (NTA) or Competition and Consumer
        Protection Commission (CCPC) directly.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">
        Why ShareSeat isn&apos;t a taxi service
      </h2>
      <p className="mt-3 text-foreground/80">
        Under the Taxi Regulation Act 2013 and the Taxi Regulation (Small Public Service Vehicle)
        Regulations, carrying passengers for hire in Ireland normally requires an SPSV
        (taxi/hackney) licence from the NTA. Irish law carves out a specific exemption for
        genuine, non-commercial lift-sharing: a driver does{" "}
        <strong>not</strong> need an SPSV licence where no payment is made for the journey other
        than a contribution towards the reasonable cost of providing it (fuel, tolls and similar
        running costs) — in other words, cost-sharing with no profit for the driver.
      </p>
      <p className="mt-3 text-foreground/80">
        ShareSeat is built around that exemption. When a driver publishes a trip, the amount they
        can charge per seat is capped automatically so the total collected from all passengers
        can never exceed the estimated cost of the trip. If a driver tries to set a higher price,
        the platform rejects it and explains why. This is enforced in the booking flow itself, not
        just written into our Terms.
      </p>
      <p className="mt-3 text-foreground/80">
        Because of this, ShareSeat drivers do not need an SPSV/taxi licence, Garda vetting for
        SPSV purposes, or NTA driver certification to offer lifts through the platform — those
        requirements apply to licensed passenger transport services, which ShareSeat is not.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Insurance</h2>
      <p className="mt-3 text-foreground/80">
        Drivers are responsible for holding valid, compulsory motor insurance (at minimum,
        third-party liability cover) and for making sure their policy covers carrying passengers
        on a cost-sharing basis. Most standard private motor policies already do, because no
        profit is being made — but it is the driver&apos;s responsibility to check this with
        their own insurer before offering a trip, and we ask every driver to confirm this when
        publishing a trip. ShareSeat does not provide, arrange or sell insurance, and is not a
        party to the insurance contract between a driver and their insurer.
      </p>
      <p className="mt-3 text-foreground/80">
        If an accident happens during a shared trip, passengers are generally covered by the
        driver&apos;s own compulsory motor insurance, in the same way as any other passenger in
        that vehicle.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Who can drive or ride</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
        <li>You must be at least 18 years old to create a ShareSeat account.</li>
        <li>Drivers must hold a valid, full driving licence for the vehicle they use.</li>
        <li>
          Drivers self-certify their licence and insurance status every time they publish a trip.
          ShareSeat does not currently verify documents directly — treat this, and a
          passenger&apos;s own judgement when choosing a trip, as part of using the platform
          safely.
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Your data</h2>
      <p className="mt-3 text-foreground/80">
        We handle personal data under the EU General Data Protection Regulation (GDPR) and
        Ireland&apos;s Data Protection Acts 2018. Full details, including your rights and how to
        contact the Data Protection Commission, are in our{" "}
        <a href="/legal/privacy" className="underline hover:text-brand-dark">
          Privacy Policy
        </a>
        . Cookies are covered separately in our{" "}
        <a href="/legal/cookies" className="underline hover:text-brand-dark">
          Cookie Policy
        </a>
        , in line with Ireland&apos;s ePrivacy Regulations (S.I. No. 336/2011).
      </p>

      <h2 className="mt-10 text-xl font-semibold text-foreground">Reporting a problem</h2>
      <p className="mt-3 text-foreground/80">
        Every trip and profile page has a &quot;Report&quot; action for unsafe, misleading or
        abusive listings and users. Reports go straight to our moderation queue. Consumer
        complaints about the platform itself can also be referred to the CCPC, and complaints
        about how we handle personal data can be referred to the Data Protection Commission — see{" "}
        <a href="/contact" className="underline hover:text-brand-dark">
          Contact &amp; complaints
        </a>
        .
      </p>
    </div>
  );
}
