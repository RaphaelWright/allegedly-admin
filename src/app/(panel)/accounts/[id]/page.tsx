import Link from "next/link";
import { DecideAccount } from "@/components/Decide";
import { Empty, History, Stamp, StoryRow } from "@/components/Records";
import { idOf, load } from "@/lib/api";
import { account } from "@/lib/contracts";
import { count, nameOf, short, size, time } from "@/lib/words";

export const metadata = { title: "Account" };
export default async function Page({ params }: PageProps<"/accounts/[id]">) {
  const id = idOf((await params).id);
  const person = await load("accounts/" + id, account);
  return (
    <>
      <p className="crumb">
        <Link href="/accounts">Accounts</Link> / {short(id)}
      </p>
      <h1>{nameOf(person)}</h1>
      <p className="stamps">
        {person.suspendedAt && <Stamp>Suspended</Stamp>}
        {person.admin && <Stamp tone="quiet">Admin</Stamp>}
      </p>
      <section className="sheet">
        <h2>Personnel file</h2>
        <dl className="facts">
          <div>
            <dt>Username</dt>
            <dd>
              {person.username ? "@" + person.username : "Not chosen yet"}
            </dd>
          </div>
          <div>
            <dt>Joined</dt>
            <dd>
              {person.agreedAt
                ? time(person.agreedAt)
                : "Before we kept the date, or not onboarded yet"}
            </dd>
          </div>
          <div>
            <dt>Has</dt>
            <dd>
              {count(person.storyCount, "story", "stories")},{" "}
              {count(person.files, "file")} ({size(person.bytes)}),{" "}
              {count(person.cases, "case")}
            </dd>
          </div>
          <div>
            <dt>WorkOS ID</dt>
            <dd className="code">{person.subject}</dd>
          </div>
          {person.suspendedAt && (
            <div>
              <dt>Suspended</dt>
              <dd>
                {time(person.suspendedAt)}. They read: “{person.suspendedReason}
                ”
              </dd>
            </div>
          )}
        </dl>
        <p>Their email address is only in the WorkOS dashboard.</p>
      </section>
      <section>
        <h2>Stories</h2>
        {person.stories.length ? (
          <ul className="rows">
            {person.stories.map((story) => (
              <StoryRow key={story.id} story={story} />
            ))}
          </ul>
        ) : (
          <Empty>They haven’t started one.</Empty>
        )}
        {person.storyCount > person.stories.length && (
          <p>Showing the {person.stories.length} changed most recently.</p>
        )}
      </section>
      <section>
        <h2>Decide</h2>
        {person.admin ? (
          <p>
            Admins can’t be suspended. Take them off ADMIN_SUBJECTS on the API
            first.
          </p>
        ) : (
          <DecideAccount id={id} suspended={person.suspendedAt !== null} />
        )}
      </section>
      <section>
        <h2>So far</h2>
        <History actions={person.actions} />
      </section>
    </>
  );
}
