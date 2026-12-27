import Link from "next/link";
import type { Action, Report, Story } from "@/lib/contracts";
import {
  count,
  date,
  kindName,
  nameOf,
  reasonName,
  short,
  time,
  whyName,
} from "@/lib/words";

export const Stamp = ({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: "red" | "quiet";
}) => (
  <span className="stamp" data-tone={tone}>
    {children}
  </span>
);
export const Empty = ({ children }: { children: React.ReactNode }) => (
  <p className="empty">{children}</p>
);

export function Pages({
  path,
  query,
  page,
  more,
}: {
  path: string;
  query: URLSearchParams;
  page: number;
  more: boolean;
}) {
  if (page === 1 && !more) return null;
  const to = (number: number) => {
    const next = new URLSearchParams(query);
    next.set("page", String(number));
    return path + "?" + next;
  };
  return (
    <nav className="pages" aria-label="Pages">
      {page > 1 && <Link href={to(page - 1)}>Previous</Link>}
      <span>Page {page}</span>
      {more && <Link href={to(page + 1)}>Next</Link>}
    </nav>
  );
}

export function ReportList({ reports }: { reports: Report[] }) {
  return (
    <ul className="rows">
      {reports.map((report) => (
        <li key={report.id}>
          <Link href={"/reports/" + report.id}>
            <strong>{reasonName(report.reason)}</strong>
            <small>
              {time(report.createdAt)}
              {report.aboutMe && " · says it’s about them"}
              {report.wantsReply && " · wants a reply"}
            </small>
          </Link>
          <span className="stamps">
            {!report.closedAt && report.urgent && (
              <Stamp tone="red">First</Stamp>
            )}
            {!report.story && <Stamp tone="quiet">Story deleted</Stamp>}
            {report.takenDown && <Stamp>Taken down</Stamp>}
            {report.suspended && <Stamp>Suspended</Stamp>}
            {report.outcome && (
              <Stamp tone="quiet">{whyName(report.outcome)}</Stamp>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A story without its title. That needs a reason to open it. */
export function StoryRow({ story }: { story: Story }) {
  return (
    <li>
      <Link href={"/stories/" + story.id}>
        <strong className="code">{short(story.id)}</strong>
        <small>
          {story.publishedAt
            ? "Published " + date(story.publishedAt)
            : "Not published"}{" "}
          · {count(story.slides, "slide")} · {count(story.workingLinks, "link")}{" "}
          · {count(story.guests, "guest")}
        </small>
      </Link>
      <span className="stamps">
        {story.openReports > 0 && (
          <Stamp tone="red">{count(story.openReports, "report")}</Stamp>
        )}
        {story.removedAt && <Stamp>Taken down</Stamp>}
      </span>
    </li>
  );
}

export function StoryFacts({ story }: { story: Story }) {
  return (
    <dl className="facts">
      <div>
        <dt>Made by</dt>
        <dd>
          <Link href={"/accounts/" + story.owner.id}>
            {nameOf(story.owner)}
          </Link>
          {story.owner.username && " @" + story.owner.username}
          {story.owner.suspended && (
            <>
              {" "}
              <Stamp>Suspended</Stamp>
            </>
          )}
        </dd>
      </div>
      <div>
        <dt>Published</dt>
        <dd>
          {story.publishedAt
            ? time(story.publishedAt) + ", version " + story.version
            : story.openable
              ? "Unpublished by its creator"
              : "Never"}
        </dd>
      </div>
      <div>
        <dt>Reach</dt>
        <dd>
          {count(story.workingLinks, "working link")},{" "}
          {count(story.guests, "guest")}, {count(story.comments, "comment")}
        </dd>
      </div>
      <div>
        <dt>Last changed</dt>
        <dd>{time(story.updatedAt)}</dd>
      </div>
      {story.removedAt && (
        <div>
          <dt>Taken down</dt>
          <dd>
            {time(story.removedAt)}. The creator reads: “{story.removedReason}”
          </dd>
        </div>
      )}
    </dl>
  );
}

export function History({ actions }: { actions: Action[] }) {
  if (!actions.length) return <Empty>Nobody has touched this yet.</Empty>;
  return (
    <ol className="history">
      {actions.map((action) => (
        <li key={action.id}>
          <p>
            <b>{kindName(action.kind)}</b>
            {action.why && ", " + whyName(action.why)}
          </p>
          <p className="said">{action.note}</p>
          <small>
            {action.by} · {time(action.at)}
          </small>
          <p className="trail">
            {action.report && (
              <Link href={"/reports/" + action.report}>
                Report {short(action.report)}
              </Link>
            )}
            {action.story && (
              <Link href={"/stories/" + action.story}>
                Story {short(action.story)}
              </Link>
            )}
            {action.account && (
              <Link href={"/accounts/" + action.account}>
                Account {short(action.account)}
              </Link>
            )}
          </p>
        </li>
      ))}
    </ol>
  );
}
