import Link from "next/link";
import { DecideStory } from "@/components/Decide";
import { OpenStory } from "@/components/OpenStory";
import {
  Empty,
  History,
  ReportList,
  Stamp,
  StoryFacts,
} from "@/components/Records";
import { idOf, load } from "@/lib/api";
import { storyDetail } from "@/lib/contracts";
import { short } from "@/lib/words";

export const metadata = { title: "Story" };
export default async function Page({ params }: PageProps<"/stories/[id]">) {
  const id = idOf((await params).id);
  const story = await load("stories/" + id, storyDetail);
  return (
    <>
      <p className="crumb">
        <Link href="/stories">Stories</Link> / {short(id)}
      </p>
      <h1>Story {short(id)}</h1>
      {story.removedAt && (
        <p className="stamps">
          <Stamp>Taken down</Stamp>
        </p>
      )}
      <section className="sheet">
        <h2>On file</h2>
        <StoryFacts story={story} />
      </section>
      <section>
        <h2>Inside</h2>
        {story.openable ? (
          <OpenStory id={id} />
        ) : (
          <Empty>It was never published, so nobody here can open it.</Empty>
        )}
      </section>
      <section>
        <h2>Decide</h2>
        <DecideStory id={id} removed={story.removedAt !== null} />
      </section>
      <section>
        <h2>Reports</h2>
        {story.reports.length ? (
          <ReportList reports={story.reports} />
        ) : (
          <Empty>Nobody has reported it.</Empty>
        )}
      </section>
      <section>
        <h2>So far</h2>
        <History actions={story.actions} />
      </section>
    </>
  );
}
