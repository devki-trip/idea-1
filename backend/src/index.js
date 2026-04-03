import { createServer } from "http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { registerSocketHandlers } from "./socket/socketHandlers.js";

async function bootstrap() {
  await connectDb();

  const app = createApp();
  const httpServer = createServer(app);

  const io = new Server(httpServer, {
    cors: { origin: env.clientUrl, methods: ["GET", "POST"], credentials: true },
  });

  registerSocketHandlers(io);

  httpServer.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server:", error);
  process.exit(1);
});
