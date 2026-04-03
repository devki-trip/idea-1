import { env } from "../config/env.js";

export const AUTH_COOKIE_NAME = "findme_token";

export function getAuthCookieOptions() {
  const isProd = env.nodeEnv === "production";
  const secure = env.cookieSecure || isProd;

  return {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    domain: env.cookieDomain,
  };
}

