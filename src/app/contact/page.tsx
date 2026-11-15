import { LEGAL } from "@/lib/legal-constants";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Contact &amp; complaints</h1>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Contact us directly</h2>
      <p className="mt-3 text-foreground/80">
        For any question, issue, or to report unsafe or misleading content, email{" "}
        <strong>{LEGAL.contactEmail}</strong>. You can also use the &quot;Report&quot; button on
        any trip or profile page.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Consumer complaints</h2>
      <p className="mt-3 text-foreground/80">
        If we can&apos;t resolve a consumer complaint directly, you can refer it to the
        Competition and Consumer Protection Commission (CCPC), which oversees consumer protection
        and online marketplace rules in Ireland.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Data protection complaints</h2>
      <p className="mt-3 text-foreground/80">
        For questions about your personal data, email {LEGAL.dataProtectionEmail}. If you&apos;re
        not satisfied with our response, you can complain to Ireland&apos;s Data Protection
        Commission at dataprotection.ie.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Registered details</h2>
      <p className="mt-3 text-foreground/80">
        {LEGAL.companyName} · CRO No. {LEGAL.croNumber} · {LEGAL.registeredAddress}
      </p>
    </div>
  );
}
