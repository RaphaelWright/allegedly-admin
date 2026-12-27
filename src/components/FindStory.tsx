"use client";
import { startTransition, useActionState } from "react";
import { findStory } from "@/lib/actions";

export function FindStory() {
  const [state, send, busy] = useActionState(findStory, {});
  return (
    <form
      className="find"
      // Sent in the body. In the address, the link would end up in history.
      method="post"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        startTransition(() => send(form));
      }}
    >
      <label>
        Private link or story ID
        <input
          name="story"
          required
          maxLength={300}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
      </label>
      <button className="button" disabled={busy}>
        {busy ? "Looking…" : "Find it"}
      </button>
      <p role="alert">{state.error}</p>
    </form>
  );
}
