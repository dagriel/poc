from datetime import datetime, UTC
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db_session
from app.models.session import Session
from app.models.user import User
from app.modules.sessions.schemas import SessionCreate, SessionResponse

router = APIRouter()


@router.post("", response_model=SessionResponse, status_code=status.HTTP_201_CREATED)
async def create_session(
    payload: SessionCreate,
    db_session: AsyncSession = Depends(get_db_session),
) -> SessionResponse:
    user = await db_session.get(User, UUID(payload.user_id))
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuário não encontrado.",
        )

    session = Session(
        user_id=user.id,
        status="started",
        recommendation_reason=payload.recommendation_reason,
        total_questions=payload.total_questions,
        started_at=datetime.now(UTC),
    )

    db_session.add(session)
    await db_session.commit()
    await db_session.refresh(session)

    return SessionResponse(
        id=str(session.id),
        user_id=str(session.user_id),
        status=session.status,
        recommendation_reason=session.recommendation_reason,
        total_questions=session.total_questions,
        started_at=session.started_at,
        ended_at=session.ended_at,
    )
