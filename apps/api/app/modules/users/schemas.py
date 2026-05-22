from pydantic import BaseModel, Field


class OnboardingCreate(BaseModel):
    target_course: str = Field(default="Medicina", min_length=3, max_length=50)
    estimated_score_range: str = Field(min_length=3, max_length=20)
    perceived_difficulty: str = Field(min_length=3, max_length=50)


class UserResponse(BaseModel):
    id: str
    target_course: str
    estimated_score_range: str
    perceived_difficulty: str
