import Link from "next/link";
import { LEGAL } from "@/lib/legal-constants";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border-subtle bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-lg font-bold text-brand-dark">
            <LogoMark className="h-6 w-6" />
            {LEGAL.brandName}
          </p>
          <p className="mt-2 text-sm text-foreground/70">
            Cost-shared journeys across Ireland — long-distance and daily commutes.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Platform</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/70">
            <li><Link href="/how-it-works" className="hover:text-brand-dark">How it works</Link></li>
            <li><Link href="/safety-regulation" className="hover:text-brand-dark">Safety & regulation</Link></li>
            <li><Link href="/search" className="hover:text-brand-dark">Find a trip</Link></li>
            <li><Link href="/trips/new" className="hover:text-brand-dark">Publish a trip</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground/70">
            <li><Link href="/legal/terms" className="hover:text-brand-dark">Terms of Service</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-brand-dark">Privacy Policy</Link></li>
            <li><Link href="/legal/cookies" className="hover:text-brand-dark">Cookie Policy</Link></li>
            <li><Link href="/legal/accessibility" className="hover:text-brand-dark">Accessibility</Link></li>
            <li><Link href="/contact" className="hover:text-brand-dark">Contact & complaints</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Company</p>
          <ul className="mt-3 space-y-1 text-sm text-foreground/70">
            <li>{LEGAL.companyName}</li>
            <li>CRO No. {LEGAL.croNumber}</li>
            <li>{LEGAL.registeredAddress}</li>
            <li>{LEGAL.contactEmail}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-subtle px-4 py-4 text-center text-xs text-foreground/60 sm:px-6">
        © {new Date().getFullYear()} {LEGAL.companyName}. {LEGAL.brandName} is an intermediary platform that
        connects drivers and passengers for cost-shared journeys; it is not a licensed passenger transport
        operator. See{" "}
        <Link href="/safety-regulation" className="underline hover:text-brand-dark">
          Safety & regulation
        </Link>{" "}
        for details.
      </div>
    </footer>
  );
}
