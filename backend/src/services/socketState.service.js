// Global in-memory socket state for MVP.
// Move this to Redis for horizontal scaling.
export const socketState = {
  queue: [],
  inQueue: new Set(),
  partnerBySocketId: new Map(),
};

export function enqueue(socketId) {
  if (socketState.inQueue.has(socketId)) return false;
  socketState.queue.push(socketId);
  socketState.inQueue.add(socketId);
  return true;
}

export function dequeue(socketId) {
  if (!socketState.inQueue.has(socketId)) return false;
  socketState.inQueue.delete(socketId);
  socketState.queue = socketState.queue.filter((id) => id !== socketId);
  return true;
}

export function setPartners(a, b) {
  socketState.partnerBySocketId.set(a, b);
  socketState.partnerBySocketId.set(b, a);
}

export function getPartner(socketId) {
  return socketState.partnerBySocketId.get(socketId) || null;
}

export function clearPartnership(socketId) {
  const partner = getPartner(socketId);
  socketState.partnerBySocketId.delete(socketId);
  if (partner) {
    socketState.partnerBySocketId.delete(partner);
  }
  return partner;
}
