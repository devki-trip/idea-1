import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AUTH_COOKIE_NAME } from "../utils/authCookies.js";

export function requireAuth(req, res, next) {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    req.auth = { userId: payload.sub };
    return next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
}

