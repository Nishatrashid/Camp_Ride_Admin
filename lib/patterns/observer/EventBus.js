const listeners = new Map();

/**
 * Observer Pattern:
 * dashboard widgets can subscribe to status events.
 */
export const EventBus = {
  subscribe(event, handler) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(handler);
    return () => listeners.get(event)?.delete(handler);
  },
  publish(event, payload) {
    listeners.get(event)?.forEach(handler => handler(payload));
  }
};
