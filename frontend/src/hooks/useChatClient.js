"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createSocket } from "../lib/socket";

const RTC_CONFIG = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

export function useChatClient() {
  const [status, setStatus] = useState("idle");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");
  const [peerSocketId, setPeerSocketId] = useState(null);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const socketRef = useRef(null);
  const listenersAttachedRef = useRef(false);

  const hasPeer = useMemo(() => Boolean(peerSocketId), [peerSocketId]);

  const setupPeerConnection = useCallback(
    (targetSocketId) => {
      if (!localStreamRef.current) return null;
      const pc = new RTCPeerConnection(RTC_CONFIG);
      peerConnectionRef.current = pc;

      localStreamRef.current.getTracks().forEach((track) => {
        pc.addTrack(track, localStreamRef.current);
      });

      pc.onicecandidate = (event) => {
        if (!event.candidate || !socketRef.current || !targetSocketId) return;
        socketRef.current.emit("signal:ice-candidate", {
          targetSocketId,
          candidate: event.candidate,
        });
      };

      pc.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === "failed") {
          setError("Peer connection failed.");
        }
      };

      return pc;
    },
    [setError]
  );

  const resetPeer = useCallback(() => {
    setPeerSocketId(null);
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = null;
    }
  }, []);

  const start = useCallback(async () => {
    setError("");
    setStatus("initializing_media");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;

      if (!socketRef.current) socketRef.current = createSocket();
      const socket = socketRef.current;

      if (!listenersAttachedRef.current) {
        listenersAttachedRef.current = true;

        socket.on("connect", () => {
          setConnected(true);
          setStatus("waiting");
          socket.emit("queue:join");
        });

        socket.on("disconnect", () => {
          setConnected(false);
          setStatus("disconnected");
          resetPeer();
        });

        socket.on("queue:waiting", ({ message }) => {
          setStatus(message || "waiting");
        });

        socket.on("match:found", async ({ peerSocketId: foundPeerId, initiator }) => {
          setPeerSocketId(foundPeerId);
          setStatus("matched");
          const pc = setupPeerConnection(foundPeerId);
          if (!pc) return;

          if (initiator) {
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            socket.emit("signal:offer", {
              targetSocketId: foundPeerId,
              sdp: offer,
            });
          }
        });

        socket.on("signal:offer", async ({ fromSocketId, sdp }) => {
          setPeerSocketId(fromSocketId);
          const pc = setupPeerConnection(fromSocketId);
          if (!pc) return;
          await pc.setRemoteDescription(new RTCSessionDescription(sdp));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit("signal:answer", {
            targetSocketId: fromSocketId,
            sdp: answer,
          });
        });

        socket.on("signal:answer", async ({ sdp }) => {
          if (!peerConnectionRef.current) return;
          await peerConnectionRef.current.setRemoteDescription(
            new RTCSessionDescription(sdp)
          );
        });

        socket.on("signal:ice-candidate", async ({ candidate }) => {
          if (!peerConnectionRef.current || !candidate) return;
          await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        });

        socket.on("chat:message", ({ message, sentAt }) => {
          setMessages((prev) => [
            ...prev,
            { author: "stranger", message, sentAt: sentAt || new Date().toISOString() },
          ]);
        });

        socket.on("peer:disconnected", () => {
          setStatus("peer_disconnected");
          resetPeer();
        });

        socket.on("error:event", ({ message }) => {
          setError(message || "Unexpected socket error.");
        });
      }

      if (socket.connected) {
        setConnected(true);
        setStatus("waiting");
        socket.emit("queue:join");
      }
    } catch (streamError) {
      setStatus("media_error");
      setError("Camera/Microphone access is required.");
    }
  }, [resetPeer, setupPeerConnection]);

  const next = useCallback(() => {
    if (!socketRef.current) return;
    resetPeer();
    setMessages([]);
    setStatus("searching_next");
    socketRef.current.emit("match:next");
  }, [resetPeer]);

  const sendMessage = useCallback(
    (message) => {
      if (!socketRef.current || !peerSocketId || !message.trim()) return;
      const payload = {
        targetSocketId: peerSocketId,
        message: message.trim(),
      };
      socketRef.current.emit("chat:message", payload);
      setMessages((prev) => [
        ...prev,
        { author: "you", message: payload.message, sentAt: new Date().toISOString() },
      ]);
    },
    [peerSocketId]
  );

  const report = useCallback(async () => {
    if (!peerSocketId || !socketRef.current) return;
    socketRef.current.emit("user:report", {
      reportedSocketId: peerSocketId,
      reason: "abuse",
    });
    setStatus("report_submitted");
  }, [peerSocketId]);

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.emit("queue:leave");
        socketRef.current.disconnect();
      }
      listenersAttachedRef.current = false;
      if (peerConnectionRef.current) peerConnectionRef.current.close();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return {
    connected,
    error,
    hasPeer,
    localVideoRef,
    messages,
    next,
    remoteVideoRef,
    report,
    sendMessage,
    start,
    status,
  };
}
