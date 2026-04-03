import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { AUTH_COOKIE_NAME, getAuthCookieOptions } from "../utils/authCookies.js";

export const authRouter = Router();

function normalizeIdentifier(value) {
  return String(value || "").trim();
}

function safeUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    profilePictureUrl: user.profilePictureUrl || "",
    createdAt: user.createdAt,
  };
}

function signToken(userId) {
  return jwt.sign({}, env.jwtSecret, {
    subject: String(userId),
    expiresIn: env.jwtExpiresIn,
  });
}

authRouter.post("/signup", async (req, res) => {
  const username = normalizeIdentifier(req.body?.username);
  const email = normalizeIdentifier(req.body?.email).toLowerCase();
  const password = String(req.body?.password || "");
  const confirmPassword = String(req.body?.confirmPassword || "");

  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ error: "All fields are required." });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ error: "Passwords do not match." });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: "Password must be at least 8 characters." });
  }
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
    return res.status(400).json({ error: "Username must be 3-24 chars (letters, numbers, underscore)." });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email." });
  }

  const existing = await User.findOne({ $or: [{ email }, { username }] }).lean();
  if (existing) {
    return res.status(409).json({ error: "Email or username already in use." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ username, email, passwordHash });

  const token = signToken(user._id);
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

  return res.status(201).json({ user: safeUser(user) });
});

authRouter.post("/login", async (req, res) => {
  const identifier = normalizeIdentifier(req.body?.identifier);
  const password = String(req.body?.password || "");
  if (!identifier || !password) {
    return res.status(400).json({ error: "Identifier and password are required." });
  }

  const query = identifier.includes("@")
    ? { email: identifier.toLowerCase() }
    : { username: identifier };

  const user = await User.findOne(query);
  if (!user) return res.status(401).json({ error: "Invalid credentials." });
  if (user.isBanned) return res.status(403).json({ error: "Account disabled." });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials." });

  const token = signToken(user._id);
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
  return res.status(200).json({ user: safeUser(user) });
});

authRouter.post("/logout", (req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, { ...getAuthCookieOptions(), maxAge: 0 });
  res.status(200).json({ ok: true });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.auth.userId);
  if (!user) return res.status(401).json({ error: "Unauthorized" });
  return res.status(200).json({ user: safeUser(user) });
});

