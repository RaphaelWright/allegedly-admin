import { History, Pages } from "@/components/Records";
import { load, pick } from "@/lib/api";
import { log } from "@/lib/contracts";

export const metadata = { title: "Log" };
export default async function Page({ searchParams }: PageProps<"/log">) {
  const query = pick(await searchParams, "page");
  const { items, page, more } = await load("log?" + query, log);
  return (
    <>
      <h1>Who did what.</h1>
      <p>
        Every story opened and every decision made here, newest first. Nobody
        can edit it from this panel.
      </p>
      <History actions={items} />
      <Pages path="/log" query={query} page={page} more={more} />
    </>
  );
}
