import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Not on file.</h1>
      <p>
        It was deleted, or the address is wrong. When someone deletes a story or
        their account, it goes from here too.
      </p>
      <p>
        <Link href="/">Back to the overview</Link>
      </p>
    </>
  );
}
