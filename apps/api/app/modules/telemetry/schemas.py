from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class TelemetryEventCreate(BaseModel):
    event_name: str = Field(min_length=3, max_length=100)
    event_version: str = Field(default="1.0.0")
    user_id: str | None = None
    session_id: str | None = None
    payload: dict[str, Any] = Field(default_factory=dict)
    occurred_at: datetime | None = None


class TelemetryEventResponse(BaseModel):
    accepted: bool
    event_name: str
