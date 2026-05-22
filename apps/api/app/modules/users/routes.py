from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db_session
from app.models.user import User
from app.modules.users.schemas import OnboardingCreate, UserResponse

router = APIRouter()


@router.post("/onboarding", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_onboarding_user(
    payload: OnboardingCreate,
    session: AsyncSession = Depends(get_db_session),
) -> UserResponse:
    user = User(
        target_course=payload.target_course,
        estimated_score_range=payload.estimated_score_range,
        perceived_difficulty=payload.perceived_difficulty,
    )
    session.add(user)
    await session.commit()
    await session.refresh(user)

    return UserResponse(
        id=str(user.id),
        target_course=user.target_course,
        estimated_score_range=user.estimated_score_range,
        perceived_difficulty=user.perceived_difficulty,
    )
