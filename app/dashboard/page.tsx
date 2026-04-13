import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/button/SignOutButton";

export default async function Page() {
  const session = await auth();

  if (!session) {
    redirect("/register");
  }

  return (
        <>
            <SignOutButton />
            <div>{session.user?.email}</div>
        </>
    );
}