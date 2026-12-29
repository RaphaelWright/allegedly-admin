/** Report reasons, as short headings. The API sends only the keys. */
const reasons: Record<string, string> = {
  harassment: "Harassment, threats or stalking",
  intimate: "Intimate images without consent",
  minor: "Sexualises someone under 18",
  private: "Private details",
  false: "False claims as fact",
  hate: "Hate",
  impersonation: "Impersonation",
  other: "Something else",
  leak: "A copy got out",
};
export const reasonName = (key: string) => reasons[key] ?? key;

const kinds: Record<string, string> = {
  open: "Opened a story",
  "take-down": "Took a story down",
  "put-back": "Put a story back",
  suspend: "Suspended an account",
  reinstate: "Lifted a suspension",
  "close-report": "Closed a report",
};
export const kindName = (key: string) => kinds[key] ?? key;
const whys: Record<string, string> = {
  report: "to look into a report",
  support: "they asked for help",
  legal: "the law requires it",
  acted: "action taken",
  dismissed: "nothing to act on",
};
export const whyName = (key: string) => whys[key] ?? key;

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const minute = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});
export const date = (at: string) => day.format(new Date(at));
/** UTC, so two admins in different places read the same time. */
export const time = (at: string) => minute.format(new Date(at)) + " UTC";
export const count = (n: number, one: string, many = one + "s") =>
  n.toLocaleString("en-GB") + " " + (n === 1 ? one : many);
export function size(bytes: number) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let step = 0;
  while (bytes >= 1000 && step < units.length - 1) {
    bytes /= 1000;
    step++;
  }
  return (
    (step && bytes < 10 ? bytes.toFixed(1) : Math.round(bytes)) +
    " " +
    units[step]
  );
}
export const nameOf = (person: {
  username: string | null;
  displayName: string | null;
}) => person.displayName ?? person.username ?? "Not onboarded yet";
export const short = (id: string) => id.slice(0, 8);
