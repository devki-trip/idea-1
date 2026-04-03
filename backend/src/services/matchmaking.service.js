import {
  dequeue,
  enqueue,
  setPartners,
  socketState,
} from "./socketState.service.js";

function popRandomFromQueue(excludeSocketId) {
  if (socketState.queue.length === 0) return null;
  const eligible = socketState.queue.filter((id) => id !== excludeSocketId);
  if (!eligible.length) return null;
  const chosen = eligible[Math.floor(Math.random() * eligible.length)];
  dequeue(chosen);
  return chosen;
}

export function joinMatchQueue(socketId) {
  return enqueue(socketId);
}

export function leaveMatchQueue(socketId) {
  return dequeue(socketId);
}

export function tryCreateMatch(socketId) {
  const peerId = popRandomFromQueue(socketId);
  if (!peerId) return null;

  dequeue(socketId);
  setPartners(socketId, peerId);
  return { a: socketId, b: peerId };
}
