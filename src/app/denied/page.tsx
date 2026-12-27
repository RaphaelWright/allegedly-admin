import { withAuth } from "@workos-inc/authkit-nextjs";
import { Wordmark } from "@/components/Brand";
import { signOut } from "@/lib/actions";

export const metadata = { title: "Not on the list" };
export default async function Page() {
  const { user } = await withAuth({ ensureSignedIn: true });
  return (
    <main className="door">
      <Wordmark />
      <h1>You’re not on the list.</h1>
      <p>
        You’re signed in, but this account can’t open the records room. Whoever
        runs Allegedly can add this ID to ADMIN_SUBJECTS on the API:
      </p>
      <p className="code ticket">{user.id}</p>
      <form action={signOut}>
        <button className="button">Use another account</button>
      </form>
    </main>
  );
}
