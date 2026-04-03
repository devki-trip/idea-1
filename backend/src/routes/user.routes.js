import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { User } from "../models/User.js";

export const userRouter = Router();

userRouter.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.auth.userId).lean();
  if (!user) return res.status(401).json({ error: "Unauthorized" });
  return res.status(200).json({
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      profilePictureUrl: user.profilePictureUrl || "",
      createdAt: user.createdAt,
    },
  });
});

userRouter.patch("/me", requireAuth, async (req, res) => {
  const username = String(req.body?.username || "").trim();
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
    return res.status(400).json({ error: "Username must be 3-24 chars (letters, numbers, underscore)." });
  }

  const exists = await User.findOne({ username, _id: { $ne: req.auth.userId } }).lean();
  if (exists) return res.status(409).json({ error: "Username already taken." });

  const user = await User.findByIdAndUpdate(
    req.auth.userId,
    { username },
    { new: true }
  );
  if (!user) return res.status(401).json({ error: "Unauthorized" });

  return res.status(200).json({
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      profilePictureUrl: user.profilePictureUrl || "",
      createdAt: user.createdAt,
    },
  });
});

