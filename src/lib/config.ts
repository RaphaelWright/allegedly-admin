export const cookieName = process.env.WORKOS_COOKIE_NAME || "wos-session";
export const configured = () =>
  Boolean(
    process.env.WORKOS_CLIENT_ID &&
    process.env.WORKOS_API_KEY &&
    (process.env.WORKOS_COOKIE_PASSWORD?.length ?? 0) >= 32 &&
    process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI &&
    process.env.API_BASE_URL,
  );
