import Link from "next/link";
import { load } from "@/lib/api";
import { overview } from "@/lib/contracts";
import { count, size } from "@/lib/words";

export default async function Page() {
  const now = await load("overview", overview);
  const rows: [string, number, number | null][] = [
    ["Accounts", now.accounts, now.newAccounts],
    ["Stories, drafts included", now.stories, null],
    ["Stories published now", now.published, null],
    ["Working links", now.workingLinks, null],
    ["Guests let in or waiting", now.guests, now.newGuests],
    ["Comments", now.comments, null],
    ["Detective cases", now.cases, null],
  ];
  return (
    <>
      <h1>What’s going on?</h1>
      <Link className="folder" href="/reports">
        <b>{now.openReports.toLocaleString("en-GB")}</b>
        <span>
          {now.openReports === 1 ? "report to read" : "reports to read"}
        </span>
        <small>{count(now.newReports, "report")} in the last 7 days</small>
      </Link>
      <section>
        <h2>The numbers</h2>
        <table className="ledger">
          <thead>
            <tr>
              <th scope="col">Counted just now</th>
              <th scope="col">Total</th>
              <th scope="col">Last 7 days</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, total, recent]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{total.toLocaleString("en-GB")}</td>
                <td>
                  {recent === null ? (
                    <span aria-label="Not counted">–</span>
                  ) : (
                    "+" + recent.toLocaleString("en-GB")
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Stories were published or republished {count(now.newVersions, "time")}{" "}
          in the last 7 days. Pictures and voice notes take up {size(now.bytes)}{" "}
          across {count(now.files, "file")}.
        </p>
      </section>
      <section>
        <h2>Closed by us</h2>
        <p>
          <Link href="/accounts?status=suspended">
            {count(now.suspended, "suspended account")}
          </Link>{" "}
          and {count(now.takenDown, "story", "stories")} taken down. Every
          decision is in the <Link href="/log">log</Link>.
        </p>
      </section>
    </>
  );
}
