"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <>
      <h1>Something isn’t adding up.</h1>
      <p>The API didn’t answer properly. Nothing was changed.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </>
  );
}
