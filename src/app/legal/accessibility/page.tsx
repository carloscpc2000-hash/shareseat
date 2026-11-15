import { LEGAL } from "@/lib/legal-constants";

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-foreground">Accessibility Statement</h1>

      <p className="mt-4 text-foreground/80">
        {LEGAL.brandName} is committed to making this site usable by as many people as possible,
        including people with disabilities, in line with the Web Content Accessibility Guidelines
        (WCAG) 2.1 at level AA and with the spirit of the European Accessibility Act, which covers
        websites and apps used to book passenger transport services.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">What we aim for</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
        <li>Readable text with sufficient colour contrast.</li>
        <li>Pages that can be navigated and used with a keyboard alone.</li>
        <li>Clear form labels and error messages.</li>
        <li>Semantic, well-structured page markup for screen readers.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Known limitations</h2>
      <p className="mt-3 text-foreground/80">
        This platform is actively developed, so some areas may not yet fully meet every
        guideline. We&apos;re working to fix issues as we find them.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-foreground">Feedback</h2>
      <p className="mt-3 text-foreground/80">
        If you find an accessibility barrier on this site, please tell us at{" "}
        {LEGAL.contactEmail} so we can fix it.
      </p>
    </div>
  );
}
