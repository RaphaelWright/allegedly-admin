"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getWorkOS, withAuth } from "@workos-inc/authkit-nextjs";
import { z } from "zod";
import { api } from "./api";
import { cookieName } from "./config";
import { found, opened, type Opened } from "./contracts";

export type Done = { error?: string; done?: string };
const text = (form: FormData, name: string) =>
  String(form.get(name) ?? "").trim();
const failed = "That didn’t go through. Nothing changed. Try again.";

/** Send one change, then refresh every page that shows its result. */
async function change(
  path: string,
  body: unknown,
  done: string,
  refused: string,
): Promise<Done> {
  let status: number;
  try {
    status = (await api(path, body)).status;
  } catch (error) {
    // Redirects travel as errors. A fetch that failed is a TypeError.
    if (error instanceof TypeError) return { error: failed };
    throw error;
  }
  revalidatePath("/", "layout");
  if (status < 300) return { done };
  if (status === 400)
    return { error: "Write a note first, up to 500 letters." };
  if (status === 404) return { error: "It has been deleted." };
  if (status === 409) return { error: refused };
  return { error: failed };
}
const report = (form: FormData) => text(form, "report") || null;
const id = z.uuid();

export async function takeDown(story: string, _: Done, form: FormData) {
  return change(
    `stories/${id.parse(story)}/take-down`,
    { message: text(form, "note"), report: report(form) },
    "Taken down. Its links have stopped working.",
    "It was already taken down.",
  );
}
export async function putBack(story: string, _: Done, form: FormData) {
  return change(
    `stories/${id.parse(story)}/put-back`,
    { note: text(form, "note") },
    "Back up. Links that were on work again.",
    "It isn’t taken down.",
  );
}
export async function suspend(account: string, _: Done, form: FormData) {
  return change(
    `accounts/${id.parse(account)}/suspend`,
    { message: text(form, "note"), report: report(form) },
    "Suspended. They’re locked out and their links are off.",
    "They’re already suspended, or they’re an admin.",
  );
}
export async function reinstate(account: string, _: Done, form: FormData) {
  return change(
    `accounts/${id.parse(account)}/reinstate`,
    { note: text(form, "note") },
    "Suspension lifted.",
    "They aren’t suspended.",
  );
}
export async function closeReport(filed: string, _: Done, form: FormData) {
  return change(
    `reports/${id.parse(filed)}/close`,
    { outcome: text(form, "outcome"), note: text(form, "note") },
    "Closed.",
    "Someone already closed it.",
  );
}

export type Opening = { error?: string; story?: Opened };
/** The reason is recorded by the API before it sends anything back. */
export async function openStory(
  story: string,
  _: Opening,
  form: FormData,
): Promise<Opening> {
  const response = await api(`stories/${id.parse(story)}/open`, {
    why: text(form, "why"),
    note: text(form, "note"),
    report: report(form),
  });
  if (response.status === 400)
    return { error: "Pick a reason and say what you’re checking." };
  if (response.status === 404) return { error: "It has been deleted." };
  if (response.status === 409)
    return { error: "That version was never published, so it stays closed." };
  if (!response.ok) return { error: failed };
  const contents = opened.parse(await response.json());
  // The history below now lists this opening.
  revalidatePath("/", "layout");
  return { story: contents };
}

/** Find a story from a private link someone sent, or from its ID. */
export async function findStory(_: Done, form: FormData): Promise<Done> {
  const typed = text(form, "story");
  const story = /\/g\/([^/?#\s]+)/.exec(typed)?.[1] ?? typed;
  if (!/^[A-Za-z0-9_-]{36,43}$/.test(story))
    return { error: "Paste the whole private link, or a story ID." };
  const response = await api("stories/find", { story });
  if (response.status === 400 || response.status === 404)
    return {
      error: "No story has that link. It may have been deleted.",
    };
  if (!response.ok) return { error: failed };
  redirect("/stories/" + found.parse(await response.json()).id);
}

export async function signOut() {
  const { sessionId } = await withAuth();
  (await cookies()).delete(cookieName);
  if (sessionId)
    try {
      await getWorkOS().userManagement.revokeSession({ sessionId });
    } catch {
      console.error("Session revocation failed after sign-out");
    }
  redirect("/signed-out");
}
