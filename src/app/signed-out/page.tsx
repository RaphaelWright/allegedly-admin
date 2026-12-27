import { Wordmark } from "@/components/Brand";

export const metadata = { title: "Signed out" };
export default function Page() {
  return (
    <main className="door">
      <Wordmark />
      <h1>We never met.</h1>
      <p>You’re signed out of the records room.</p>
      {/* A full navigation, because the next page is on WorkOS. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="button" href="/">
        Sign in again
      </a>
    </main>
  );
}
