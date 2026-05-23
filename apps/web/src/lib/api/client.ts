import type {
  AttemptCreateRequest,
  AttemptResponse,
  DiagnosticSummaryResponse,
  OnboardingRequest,
  QuestionListItem,
  QuestionResponse,
  SessionCreateRequest,
  SessionResponse,
  TelemetryEventRequest,
  UserResponse,
} from "@/lib/api/types";

const API_BASE_URL = (() => {
  if (typeof window === "undefined") {
    return process.env.API_INTERNAL_BASE_URL ?? "http://api:8000/api/v1";
  }

  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";
})();

async function apiRequest<TResponse>(
  path: string,
  init?: RequestInit,
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return (await response.json()) as TResponse;
}

export const apiClient = {
  createOnboardingUser(payload: OnboardingRequest) {
    return apiRequest<UserResponse>("/users/onboarding", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  createSession(payload: SessionCreateRequest) {
    return apiRequest<SessionResponse>("/sessions", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  listQuestions(params?: {
    topic?: string;
    cognitive_type?: string;
    difficulty?: string;
  }) {
    const search = new URLSearchParams();

    if (params?.topic) search.set("topic", params.topic);
    if (params?.cognitive_type) search.set("cognitive_type", params.cognitive_type);
    if (params?.difficulty) search.set("difficulty", params.difficulty);

    const suffix = search.toString() ? `?${search.toString()}` : "";
    return apiRequest<QuestionListItem[]>(`/questions${suffix}`);
  },

  getQuestion(questionId: string) {
    return apiRequest<QuestionResponse>(`/questions/${questionId}`);
  },

  createAttempt(payload: AttemptCreateRequest) {
    return apiRequest<AttemptResponse>("/attempts", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  trackTelemetry(payload: TelemetryEventRequest) {
    return apiRequest<{ accepted: boolean; event_name: string }>("/telemetry/events", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getDiagnostics(sessionId: string) {
    return apiRequest<DiagnosticSummaryResponse>(`/diagnostics/${sessionId}`);
  },
};
