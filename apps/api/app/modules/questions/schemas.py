from typing import Literal
from uuid import UUID

from pydantic import BaseModel, Field


class AlternativeResponse(BaseModel):
    letter: Literal["A", "B", "C", "D", "E"]
    content: str


class QuestionListItem(BaseModel):
    id: UUID
    topic: str
    cognitive_type: str
    difficulty: str
    stem_preview: str = Field(min_length=1, max_length=120)


class QuestionResponse(BaseModel):
    id: UUID
    topic: str
    cognitive_type: str
    difficulty: str
    stem_text: str
    image_url: str | None = None
    official_answer: Literal["A", "B", "C", "D", "E"]
    alternatives: list[AlternativeResponse]
