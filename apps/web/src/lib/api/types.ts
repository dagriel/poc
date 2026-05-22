export type OnboardingRequest = {
  target_course: string;
  estimated_score_range: string;
  perceived_difficulty: string;
};

export type UserResponse = {
  id: string;
  target_course: string;
  estimated_score_range: string;
  perceived_difficulty: string;
};

export type SessionCreateRequest = {
  user_id: string;
  total_questions?: number;
  recommendation_reason?: string | null;
};

export type SessionResponse = {
  id: string;
  user_id: string;
  status: string;
  recommendation_reason: string | null;
  total_questions: number | null;
  started_at: string | null;
  ended_at: string | null;
};

export type QuestionListItem = {
  id: string;
  topic: string;
  cognitive_type: string;
  difficulty: string;
  stem_preview: string;
};

export type QuestionResponse = {
  id: string;
  topic: string;
  cognitive_type: string;
  difficulty: string;
  stem_text: string;
  image_url: string | null;
  official_answer: "A" | "B" | "C" | "D" | "E";
  alternatives: Array<{
    letter: "A" | "B" | "C" | "D" | "E";
    content: string;
  }>;
};

export type AttemptCreateRequest = {
  user_id: string;
  session_id: string;
  question_id: string;
  selected_alternative: string;
  response_time_seconds: number;
  confidence_level: number;
};

export type AttemptResponse = {
  id: string;
  user_id: string;
  session_id: string;
  question_id: string;
  selected_alternative: string;
  is_correct: boolean;
  response_time_seconds: number;
  confidence_level: number;
  created_at: string | null;
};

export type TelemetryEventRequest = {
  event_name: string;
  event_version?: string;
  user_id?: string | null;
  session_id?: string | null;
  payload?: Record<string, unknown>;
  occurred_at?: string | null;
};

export type DiagnosticSummaryResponse = {
  session_id: string;
  total_attempts: number;
  accuracy_rate: number;
  slow_rate: number;
  fragile_correct_rate: number;
  impulsive_error_rate: number;
  strongest_signal: string;
  explanation: string;
  recommendation_topic: string;
  recommendation_difficulty: string;
  recommendation_size: number;
  recommendation_focus: string;
};
