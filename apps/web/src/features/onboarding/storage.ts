const STORAGE_KEYS = {
  userId: "coach-cognitivo:user-id",
  sessionId: "coach-cognitivo:session-id",
} as const;

export function saveUserId(userId: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEYS.userId, userId);
}

export function getUserId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEYS.userId);
}

export function saveSessionId(sessionId: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEYS.sessionId, sessionId);
}

export function getSessionId() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEYS.sessionId);
}
