import Link from "next/link";
import { Empty, Pages, ReportList } from "@/components/Records";
import { load, pick } from "@/lib/api";
import { reports } from "@/lib/contracts";

export const metadata = { title: "Reports" };
export default async function Page({ searchParams }: PageProps<"/reports">) {
  const query = pick(await searchParams, "status", "page");
  const { items, page, more } = await load("reports?" + query, reports);
  const closed = query.get("status") === "closed";
  return (
    <>
      <h1>{closed ? "Case closed." : "Needs a look."}</h1>
      <nav className="switch" aria-label="Which reports">
        <Link href="/reports" aria-current={closed ? undefined : "page"}>
          Open
        </Link>
        <Link
          href="/reports?status=closed"
          aria-current={closed ? "page" : undefined}
        >
          Closed
        </Link>
      </nav>
      {items.length ? (
        <ReportList reports={items} />
      ) : (
        <Empty>
          {closed ? "No closed reports yet." : "Nothing to read. All quiet."}
        </Empty>
      )}
      <Pages path="/reports" query={query} page={page} more={more} />
    </>
  );
}
