from pydantic import BaseModel


class DiagnosticSummary(BaseModel):
    session_id: str
    total_attempts: int
    accuracy_rate: float
    slow_rate: float
    fragile_correct_rate: float
    impulsive_error_rate: float
    strongest_signal: str
    explanation: str
    recommendation_topic: str
    recommendation_difficulty: str
    recommendation_size: int
    recommendation_focus: str
