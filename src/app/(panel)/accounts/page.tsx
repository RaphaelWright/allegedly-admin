import Form from "next/form";
import Link from "next/link";
import { Empty, Pages, Stamp } from "@/components/Records";
import { load, pick } from "@/lib/api";
import { accounts } from "@/lib/contracts";
import { count, date, nameOf } from "@/lib/words";

export const metadata = { title: "Accounts" };
export default async function Page({ searchParams }: PageProps<"/accounts">) {
  const query = pick(await searchParams, "q", "status", "page");
  const { items, page, more } = await load("accounts?" + query, accounts);
  const q = query.get("q") ?? "";
  const status = query.get("status") ?? "";
  return (
    <>
      <h1>Who’s who?</h1>
      <Form className="find" action="/accounts" key={q + "/" + status}>
        <label>
          Name, username or ID
          <input
            name="q"
            type="search"
            defaultValue={q}
            maxLength={100}
            autoComplete="off"
            autoCapitalize="none"
          />
        </label>
        <label className="tick">
          <input
            type="checkbox"
            name="status"
            value="suspended"
            defaultChecked={status === "suspended"}
          />
          Suspended only
        </label>
        <button className="button">Search</button>
      </Form>
      {items.length ? (
        <ul className="rows">
          {items.map((person) => (
            <li key={person.id}>
              <Link href={"/accounts/" + person.id}>
                <strong>{nameOf(person)}</strong>
                <small>
                  {person.username && "@" + person.username + " · "}
                  {person.agreedAt && "Joined " + date(person.agreedAt) + " · "}
                  {count(person.stories, "story", "stories")}
                </small>
              </Link>
              {person.suspendedAt && (
                <span className="stamps">
                  <Stamp>Suspended</Stamp>
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Empty>
          {q || status ? "Nobody matches that." : "No accounts yet."}
        </Empty>
      )}
      <Pages path="/accounts" query={query} page={page} more={more} />
    </>
  );
}
