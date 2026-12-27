"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="door">
      <h1>The room is shut.</h1>
      <p>The API isn’t answering, so there’s nothing to show yet.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
