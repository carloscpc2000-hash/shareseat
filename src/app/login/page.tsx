import Link from "next/link";
import { LoginForm } from "@/components/forms/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string }>;
}) {
  const { registered } = await searchParams;

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Log in</h1>
      <p className="mt-2 text-sm text-foreground/70">
        New to ShareSeat?{" "}
        <Link href="/register" className="font-medium text-brand-dark underline">
          Create an account
        </Link>
      </p>

      {registered && (
        <p className="mt-4 rounded-md bg-brand-light px-3 py-2 text-sm text-brand-dark">
          Account created — you can now log in.
        </p>
      )}

      <div className="mt-6">
        <LoginForm />
      </div>
    </div>
  );
}
