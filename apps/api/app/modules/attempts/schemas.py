from datetime import datetime

from pydantic import BaseModel, Field


class AttemptCreate(BaseModel):
    user_id: str = Field(min_length=36, max_length=36)
    session_id: str = Field(min_length=36, max_length=36)
    question_id: str = Field(min_length=36, max_length=36)
    selected_alternative: str = Field(min_length=1, max_length=1)
    response_time_seconds: int = Field(ge=0, le=3600)
    confidence_level: int = Field(ge=1, le=5)


class AttemptResponse(BaseModel):
    id: str
    user_id: str
    session_id: str
    question_id: str
    selected_alternative: str
    is_correct: bool
    response_time_seconds: int
    confidence_level: int
    created_at: datetime | None
