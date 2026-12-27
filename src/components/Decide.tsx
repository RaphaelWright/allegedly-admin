import { putBack, reinstate, suspend, takeDown } from "@/lib/actions";
import { Act } from "./Act";

/** Take a story down, or put it back. */
export function DecideStory({
  id,
  removed,
  report,
}: {
  id: string;
  removed: boolean;
  report?: string;
}) {
  return removed ? (
    <Act
      key="back"
      title="Put the story back"
      explain="Links that weren’t turned off or expired start working again."
      label="Why it’s going back up"
      hint="Only admins see this."
      button="Put it back"
      action={putBack.bind(null, id)}
    />
  ) : (
    <Act
      key="down"
      title="Take the story down"
      explain="Every link stops at once, and it can’t be published again. Nothing is deleted, so you can put it back."
      label="What the creator will read"
      hint="Say which rule it broke. Never mention a report or who sent it."
      button="Take it down"
      action={takeDown.bind(null, id)}
      report={report}
    />
  );
}

/** Suspend an account, or let it back in. */
export function DecideAccount({
  id,
  suspended,
  report,
}: {
  id: string;
  suspended: boolean;
  report?: string;
}) {
  return suspended ? (
    <Act
      key="back"
      title="Lift the suspension"
      explain="They can sign in again, and links to their stories start working. Stories you took down stay down."
      label="Why they’re coming back"
      hint="Only admins see this."
      button="Let them back in"
      action={reinstate.bind(null, id)}
    />
  ) : (
    <Act
      key="out"
      title="Suspend the account"
      explain="They’re locked out and every link to every story they made stops. They can still delete their account. Nothing else is deleted."
      label="What they will read"
      hint="Say which rule they broke. Never mention a report or who sent it."
      button="Suspend them"
      action={suspend.bind(null, id)}
      report={report}
    />
  );
}
