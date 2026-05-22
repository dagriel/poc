from datetime import datetime

from pydantic import BaseModel, Field


class SessionCreate(BaseModel):
    user_id: str = Field(min_length=36, max_length=36)
    total_questions: int = Field(default=20, ge=1, le=60)
    recommendation_reason: str | None = Field(default=None, max_length=1000)


class SessionResponse(BaseModel):
    id: str
    user_id: str
    status: str
    recommendation_reason: str | None
    total_questions: int | None
    started_at: datetime | None
    ended_at: datetime | None
