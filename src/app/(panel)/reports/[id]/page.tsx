import Link from "next/link";
import { Act } from "@/components/Act";
import { DecideAccount, DecideStory } from "@/components/Decide";
import { OpenStory } from "@/components/OpenStory";
import { History, Stamp, StoryFacts } from "@/components/Records";
import { closeReport } from "@/lib/actions";
import { idOf, load } from "@/lib/api";
import { reportDetail } from "@/lib/contracts";
import { nameOf, reasonName, short, time, whyName } from "@/lib/words";

export const metadata = { title: "Report" };
export default async function Page({ params }: PageProps<"/reports/[id]">) {
  const id = idOf((await params).id);
  const report = await load("reports/" + id, reportDetail);
  const { about, guest } = report;
  // Sent by the creator about a guest, not by a guest about the story.
  const leak = report.reason === "leak";
  return (
    <>
      <p className="crumb">
        <Link href="/reports">Reports</Link> / {short(id)}
      </p>
      <h1>{reasonName(report.reason)}</h1>
      <p className="stamps">
        {report.closedAt ? (
          <Stamp tone="quiet">
            Closed, {whyName(report.outcome ?? "dismissed")}
          </Stamp>
        ) : (
          <Stamp tone="red">Open</Stamp>
        )}
        {report.takenDown && <Stamp>Taken down</Stamp>}
        {report.suspended && <Stamp>Suspended</Stamp>}
      </p>
      {!report.closedAt && report.urgent && (
        <p className="warning">
          Handle this one first. If it looks real, take the story down before
          opening it. Some material is illegal to view or copy, and you may have
          to tell the authorities.
        </p>
      )}
      <section className="sheet">
        <h2>What they told us</h2>
        <p className="said">
          {report.details || "They left the details empty."}
        </p>
        <dl className="facts">
          <div>
            <dt>Sent</dt>
            <dd>{time(report.createdAt)}</dd>
          </div>
          {leak ? (
            <>
              <div>
                <dt>Seen at</dt>
                <dd className="said">{report.place}</dd>
              </div>
              <div>
                <dt>Code on it</dt>
                <dd>{report.code ?? "None given"}</dd>
              </div>
            </>
          ) : (
            <div>
              <dt>About them</dt>
              <dd>
                {report.aboutMe ? "Yes, they say it is" : "They didn’t say so"}
              </dd>
            </div>
          )}
          <div>
            <dt>Reply to</dt>
            <dd>
              {report.email ? (
                <a href={"mailto:" + report.email}>{report.email}</a>
              ) : report.closedAt ? (
                "Erased when the report was closed, if there was one"
              ) : (
                "No address left"
              )}
            </dd>
          </div>
          <div>
            <dt>{leak ? "Version at the time" : "Version they saw"}</dt>
            <dd>{report.version}</dd>
          </div>
        </dl>
      </section>
      {leak && (
        <section>
          <h2>Whose copy</h2>
          {guest ? (
            <>
              <p>
                The code belongs to {guest.name ?? "a guest who gave no name"}
                {guest.removed && ", since removed by the creator"}. Guests
                choose their own names, and a mark can be faked, so this alone
                proves nothing.
              </p>
              {guest.account ? (
                <>
                  <p>
                    They kept the story with the account{" "}
                    <Link href={"/accounts/" + guest.account.id}>
                      {nameOf(guest.account)}
                    </Link>
                    .
                  </p>
                  <DecideAccount
                    id={guest.account.id}
                    suspended={guest.account.suspended}
                    report={id}
                  />
                </>
              ) : (
                <p>No account is tied to them, so there is none to suspend.</p>
              )}
            </>
          ) : (
            <p>
              {report.code
                ? "The code matches no guest of this story, or that guest is gone."
                : "Without a code there is no telling."}
            </p>
          )}
        </section>
      )}
      {about ? (
        <>
          <section>
            <h2>
              The story{" "}
              <Link href={"/stories/" + about.id}>{short(about.id)}</Link>
            </h2>
            <StoryFacts story={about} />
            <OpenStory id={about.id} report={id} />
          </section>
          {/* The creator sent a leak report, so it is no case against them. */}
          {!leak && (
            <section>
              <h2>Decide</h2>
              <DecideStory
                id={about.id}
                removed={about.removedAt !== null}
                report={id}
              />
              <DecideAccount
                id={about.owner.id}
                suspended={about.owner.suspended}
                report={id}
              />
            </section>
          )}
        </>
      ) : (
        <section>
          <h2>The story</h2>
          <p>It has been deleted, so there is nothing left to open.</p>
        </section>
      )}
      {!report.closedAt && (
        <section>
          <h2>Finish</h2>
          <Act
            title="Close the report"
            explain={
              report.email
                ? "This erases their email address for good, so reply first."
                : "It moves to Closed. This can’t be undone."
            }
            label="What you found"
            hint="Only admins see this."
            button="Close it"
            action={closeReport.bind(null, id)}
          >
            <fieldset>
              <legend>How did it end?</legend>
              <label>
                <input type="radio" name="outcome" value="acted" required />
                We did something about it
              </label>
              <label>
                <input type="radio" name="outcome" value="dismissed" />
                Nothing to act on
              </label>
            </fieldset>
          </Act>
        </section>
      )}
      <section>
        <h2>So far</h2>
        <History actions={report.actions} />
      </section>
    </>
  );
}
