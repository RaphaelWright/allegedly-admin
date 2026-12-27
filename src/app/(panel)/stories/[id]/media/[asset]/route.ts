import { z } from "zod";
import { api } from "@/lib/api";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};
/** Pass one file through. The API checks that this admin opened the story. */
export async function GET(
  _: Request,
  { params }: RouteContext<"/stories/[id]/media/[asset]">,
) {
  const { id, asset } = await params;
  if (![id, asset].every((part) => z.uuid().safeParse(part).success))
    return new Response(null, { status: 404, headers });
  const media = await api(`stories/${id}/media/${asset}`);
  if (!media.ok) {
    await media.text();
    return new Response(null, {
      status: media.status < 500 ? 404 : 502,
      headers,
    });
  }
  const length = media.headers.get("content-length");
  return new Response(media.body, {
    headers: {
      ...headers,
      "Content-Type":
        media.headers.get("content-type") ?? "application/octet-stream",
      ...(length && { "Content-Length": length }),
    },
  });
}
