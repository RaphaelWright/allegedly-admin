import "server-only";
import { cache } from "react";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { me } from "./contracts";

export class ApiError extends Error {
  constructor(readonly status: number) {
    super("Admin request failed");
  }
}
/**
 * Call /v1/admin as the person signed in. This app decides nothing: the API
 * checks on every request that they are an admin.
 */
export async function api(path: string, body?: unknown) {
  const { accessToken } = await withAuth({ ensureSignedIn: true });
  const response = await fetch(
    new URL("/v1/admin/" + path, process.env.API_BASE_URL),
    {
      method: body === undefined ? "GET" : "POST",
      cache: "no-store",
      // Never follow. Cloudflare Workers rejects "error".
      redirect: "manual",
      headers: {
        Authorization: "Bearer " + accessToken,
        "Content-Type": "application/json",
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    },
  );
  if (response.status === 403) redirect("/denied");
  return response;
}
export async function load<T>(path: string, schema: z.ZodType<T>) {
  const response = await api(path);
  if (response.status === 404) notFound();
  if (!response.ok) throw new ApiError(response.status);
  return schema.parse(await response.json());
}
/** For the ID in an address, which anyone can type. */
export const idOf = (value: string) => {
  const parsed = z.uuid().safeParse(value);
  if (!parsed.success) notFound();
  return parsed.data;
};
/** Cached for one request, because the layout and pages both ask. */
export const getMe = cache(() => load("me", me));

type Search = Record<string, string | string[] | undefined>;
/** Keep only the named search fields, ready for the API or a link. */
export function pick(search: Search, ...names: string[]) {
  const query = new URLSearchParams();
  for (const name of names) {
    const value = search[name];
    if (typeof value === "string" && value.trim()) query.set(name, value);
  }
  return query;
}
