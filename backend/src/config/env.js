import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  mongodbUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/random-video-chat",
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000),
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 120),
  jwtSecret: process.env.JWT_SECRET || "dev_only_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv: process.env.NODE_ENV || "development",
  cookieSecure: String(process.env.COOKIE_SECURE || "").toLowerCase() === "true",
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
};
