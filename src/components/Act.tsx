"use client";
import { startTransition, useActionState, useId } from "react";
import type { Done } from "@/lib/actions";

/**
 * One decision, folded away until it is wanted. Opening it and writing the
 * note are the confirmation.
 */
export function Act({
  title,
  explain,
  label,
  hint,
  button,
  action,
  report,
  children,
}: {
  title: string;
  explain: string;
  label: string;
  hint?: string;
  button: string;
  action: (state: Done, form: FormData) => Promise<Done>;
  /** The report this is about, for the log. */
  report?: string;
  children?: React.ReactNode;
}) {
  const [state, send, busy] = useActionState(action, {});
  const hinted = useId();
  return (
    <details className="act">
      <summary>{title}</summary>
      <form
        // Not an action prop: React would clear the note after an error.
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          startTransition(() => send(form));
        }}
      >
        <p>{explain}</p>
        {report && <input type="hidden" name="report" value={report} />}
        {children}
        <label>
          {label}
          <textarea
            name="note"
            rows={3}
            required
            maxLength={500}
            aria-describedby={hint ? hinted : undefined}
          />
        </label>
        {hint && <small id={hinted}>{hint}</small>}
        <button className="button" disabled={busy}>
          {busy ? "Filing…" : button}
        </button>
        <p role="alert">{state.error}</p>
      </form>
    </details>
  );
}
