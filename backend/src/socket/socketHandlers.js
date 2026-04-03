import { Report } from "../models/Report.js";
import {
  joinMatchQueue,
  leaveMatchQueue,
  tryCreateMatch,
} from "../services/matchmaking.service.js";
import {
  clearPartnership,
  getPartner,
} from "../services/socketState.service.js";

function emitMatchFound(io, socketA, socketB) {
  io.to(socketA).emit("match:found", {
    peerSocketId: socketB,
    initiator: true,
  });
  io.to(socketB).emit("match:found", {
    peerSocketId: socketA,
    initiator: false,
  });
}

export function registerSocketHandlers(io) {
  io.on("connection", (socket) => {
    socket.emit("queue:waiting", { message: "Connected. Click start to queue." });

    socket.on("queue:join", () => {
      joinMatchQueue(socket.id);
      const match = tryCreateMatch(socket.id);

      if (!match) {
        socket.emit("queue:waiting", { message: "Waiting for a stranger..." });
        return;
      }

      emitMatchFound(io, match.a, match.b);
    });

    socket.on("queue:leave", () => {
      leaveMatchQueue(socket.id);
    });

    socket.on("match:next", () => {
      // End current peer session, then requeue this socket.
      const oldPeer = clearPartnership(socket.id);
      if (oldPeer) {
        io.to(oldPeer).emit("peer:disconnected", { reason: "next_clicked" });
        joinMatchQueue(oldPeer);
        const oldPeerMatch = tryCreateMatch(oldPeer);
        if (oldPeerMatch) emitMatchFound(io, oldPeerMatch.a, oldPeerMatch.b);
      }

      joinMatchQueue(socket.id);
      const newMatch = tryCreateMatch(socket.id);
      if (newMatch) {
        emitMatchFound(io, newMatch.a, newMatch.b);
      } else {
        socket.emit("queue:waiting", { message: "Searching for next stranger..." });
      }
    });

    socket.on("signal:offer", ({ targetSocketId, sdp }) => {
      io.to(targetSocketId).emit("signal:offer", { fromSocketId: socket.id, sdp });
    });

    socket.on("signal:answer", ({ targetSocketId, sdp }) => {
      io.to(targetSocketId).emit("signal:answer", { fromSocketId: socket.id, sdp });
    });

    socket.on("signal:ice-candidate", ({ targetSocketId, candidate }) => {
      io.to(targetSocketId).emit("signal:ice-candidate", {
        fromSocketId: socket.id,
        candidate,
      });
    });

    socket.on("chat:message", ({ targetSocketId, message }) => {
      if (!message || typeof message !== "string") return;
      io.to(targetSocketId).emit("chat:message", {
        fromSocketId: socket.id,
        message: message.slice(0, 500),
        sentAt: new Date().toISOString(),
      });
    });

    socket.on("user:report", async ({ reportedSocketId, reason }) => {
      try {
        await Report.create({
          reporterSocketId: socket.id,
          reportedSocketId,
          reason: reason || "unspecified",
          metadata: {
            country: "unknown",
            ip: socket.handshake.address || "unknown",
            source: "socket",
          },
        });
      } catch (error) {
        socket.emit("error:event", { message: "Report failed. Please retry." });
      }
    });

    socket.on("disconnect", () => {
      leaveMatchQueue(socket.id);
      const peer = clearPartnership(socket.id);
      if (peer) {
        io.to(peer).emit("peer:disconnected", { reason: "peer_disconnected" });
      }
    });
  });
}
