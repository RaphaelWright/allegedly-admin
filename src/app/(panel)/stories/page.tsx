import Link from "next/link";
import { FindStory } from "@/components/FindStory";

export const metadata = { title: "Stories" };
export default function Page() {
  return (
    <>
      <h1>Which story?</h1>
      <p>
        Paste the private link someone sent you. It works even if the link has
        been turned off. Stories can’t be searched by title or content, because
        they’re private.
      </p>
      <FindStory />
      <p>
        No link? Find <Link href="/accounts">the account</Link> that made it.
      </p>
    </>
  );
}
