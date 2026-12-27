import { authkitProxy } from "@workos-inc/authkit-nextjs";
import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import { configured } from "./lib/config";

const authenticate = authkitProxy({
  middlewareAuth: { enabled: true, unauthenticatedPaths: [] },
});
export default function proxy(request: NextRequest, event: NextFetchEvent) {
  if (!configured())
    return new NextResponse("The admin panel is awaiting configuration.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  return authenticate(request, event);
}
// Everything needs a sign-in except the way in, the way out and static files.
export const config = {
  matcher: ["/((?!_next/|assets/|icon.svg$|callback$|signed-out$).*)"],
};
