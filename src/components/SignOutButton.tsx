import { signOutAction } from "@/lib/actions/auth";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="rounded-md px-3 py-2 text-sm font-medium text-foreground/70 hover:text-foreground"
      >
        Log out
      </button>
    </form>
  );
}
