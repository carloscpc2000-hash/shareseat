import Link from "next/link";
import { RegisterForm } from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
      <p className="mt-2 text-sm text-foreground/70">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-brand-dark underline">
          Log in
        </Link>
      </p>

      <div className="mt-6">
        <RegisterForm />
      </div>
    </div>
  );
}
