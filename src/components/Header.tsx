import Link from "next/link";
import { auth } from "@/auth";
import { LEGAL } from "@/lib/legal-constants";
import { SignOutButton } from "./SignOutButton";
import { LogoMark } from "./Logo";

const navLinks = [
  { href: "/search", label: "Find a trip" },
  { href: "/trips/new", label: "Publish a trip" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/safety-regulation", label: "Safety & regulation" },
];

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b border-border-subtle bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-brand-dark">
          <LogoMark />
          {LEGAL.brandName}
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-foreground/80 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-dark">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {session?.user ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand-dark"
              >
                Dashboard
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand-dark"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-brand px-3 py-2 text-sm font-medium text-white hover:bg-brand-dark"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
      <nav className="flex flex-wrap gap-4 px-4 pb-3 text-sm font-medium text-foreground/80 md:hidden">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-brand-dark">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
