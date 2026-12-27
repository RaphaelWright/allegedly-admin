"use client";
import { startTransition, useActionState } from "react";
import { openStory } from "@/lib/actions";
import type { Exhibit, Opened } from "@/lib/contracts";
import { time } from "@/lib/words";

/** Curves through the middle of each step, as the story viewer draws them. */
function path(points: number[]) {
  const [x, y] = points;
  if (points.length < 4) return `M${x} ${y}h0`;
  let d = `M${x} ${y}`;
  for (let i = 2; i < points.length - 2; i += 2) {
    const [cx, cy, nx, ny] = points.slice(i, i + 4);
    d += `Q${cx} ${cy} ${(cx + nx) / 2} ${(cy + ny) / 2}`;
  }
  return d + `L${points.at(-2)} ${points.at(-1)}`;
}

function Item({ item, media }: { item: Exhibit; media: string }) {
  switch (item.kind) {
    case "text":
      return <p className="said">{item.text}</p>;
    case "sticker":
      return (
        <p>
          <small>Sticker</small> {item.text}
        </p>
      );
    case "hidden":
      return (
        <p className="said">
          <small>Hidden under {item.effect}</small> {item.text}
        </p>
      );
    case "person":
      return (
        <p>
          <small>Person</small> {item.name}
          {item.role && ", " + item.role}
        </p>
      );
    case "poll":
      return (
        <p>
          <small>Vote</small> {item.options.join(" / ")}
        </p>
      );
    case "image":
      return (
        <details className="covered">
          <summary>Show picture: {item.text}</summary>
          {/* A private stream. The image optimiser would keep a copy. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media + item.asset} alt={item.text} loading="lazy" />
        </details>
      );
    case "voice":
      return (
        <div>
          <p>
            <small>Voice note</small> {item.title}
          </p>
          <audio controls preload="none" src={media + item.asset} />
          {item.text && <p className="said">{item.text}</p>}
        </div>
      );
    case "drawing":
      return (
        <figure>
          <svg
            viewBox={`0 0 ${item.width} ${item.height}`}
            role="img"
            aria-label={item.text || "A drawing without a description"}
          >
            {item.strokes.map((stroke, i) => (
              <path
                key={i}
                d={path(stroke.points)}
                fill="none"
                stroke={`var(--color-${stroke.color})`}
                strokeWidth={stroke.size}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </svg>
          <figcaption>
            <small>Drawing</small> {item.text}
          </figcaption>
        </figure>
      );
  }
}

function Contents({ id, story }: { id: string; story: Opened }) {
  const media = "/stories/" + id + "/media/";
  return (
    <div className="contents">
      <h3 ref={(node) => node?.focus()} tabIndex={-1}>
        {story.title}
      </h3>
      <p>
        Version {story.version}, published {time(story.publishedAt)}. This is a
        plain list of what each slide says, hidden text included. It doesn’t
        show the layout, so something here may be covered on the real slide.
        Pictures stay closed until you open them, and load for an hour.
      </p>
      <ol className="slides">
        {story.slides.map((slide) => (
          <li key={slide.number}>
            <h4>Slide {slide.number}</h4>
            {slide.items.length ? (
              slide.items.map((item, i) => (
                <Item key={i} item={item} media={media} />
              ))
            ) : (
              <p>Nothing but decoration.</p>
            )}
          </li>
        ))}
      </ol>
      <h4>Comments</h4>
      {story.comments.length ? (
        <ul className="comments">
          {story.comments.map((comment) => (
            <li key={comment.id}>
              <b>{comment.name}</b>
              {comment.creator && " (the creator)"}
              <p className="said">{comment.text}</p>
              <small>{time(comment.createdAt)}</small>
            </li>
          ))}
        </ul>
      ) : (
        <p>None.</p>
      )}
    </div>
  );
}

/** Asks for a reason first. Reloading the page closes the story again. */
export function OpenStory({ id, report }: { id: string; report?: string }) {
  const [state, send, busy] = useActionState(openStory.bind(null, id), {});
  if (state.story) return <Contents id={id} story={state.story} />;
  return (
    <form
      className="sealed"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        startTransition(() => send(form));
      }}
    >
      <p>
        Private until there’s a reason. Yours is saved in the log with your
        name, every time.
      </p>
      {report ? (
        <>
          <input type="hidden" name="why" value="report" />
          <input type="hidden" name="report" value={report} />
        </>
      ) : (
        <fieldset>
          <legend>Why are you opening it?</legend>
          <label>
            <input type="radio" name="why" value="report" required />
            To look into a report
          </label>
          <label>
            <input type="radio" name="why" value="support" />
            Its creator asked for help
          </label>
          <label>
            <input type="radio" name="why" value="legal" />
            The law requires it
          </label>
        </fieldset>
      )}
      <label>
        What are you checking?
        <input name="note" required maxLength={500} autoComplete="off" />
      </label>
      <button className="button" disabled={busy}>
        {busy ? "Opening…" : "Break the seal"}
      </button>
      <p role="alert">{state.error}</p>
    </form>
  );
}
