import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/", (_, res) => {
  res.status(200).json({ ok: true, service: "random-video-chat-backend" });
});
