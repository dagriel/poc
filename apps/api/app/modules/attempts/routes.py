from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db_session
from app.models.attempt import Attempt
from app.models.question import Question
from app.models.session import Session
from app.models.user import User
from app.modules.attempts.schemas import AttemptCreate, AttemptResponse

router = APIRouter()


@router.post("", response_model=AttemptResponse, status_code=status.HTTP_201_CREATED)
async def create_attempt(
    payload: AttemptCreate,
    db_session: AsyncSession = Depends(get_db_session),
) -> AttemptResponse:
    user = await db_session.get(User, UUID(payload.user_id))
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuário não encontrado.")

    session = await db_session.get(Session, UUID(payload.session_id))
    if session is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sessão não encontrada.")

    question = await db_session.get(Question, UUID(payload.question_id))
    if question is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Questão não encontrada.")

    is_correct = payload.selected_alternative.upper() == question.official_answer.upper()

    attempt = Attempt(
        user_id=user.id,
        session_id=session.id,
        question_id=question.id,
        selected_alternative=payload.selected_alternative.upper(),
        is_correct=is_correct,
        response_time_seconds=payload.response_time_seconds,
        confidence_level=payload.confidence_level,
    )

    db_session.add(attempt)
    await db_session.commit()
    await db_session.refresh(attempt)

    return AttemptResponse(
        id=str(attempt.id),
        user_id=str(attempt.user_id),
        session_id=str(attempt.session_id),
        question_id=str(attempt.question_id),
        selected_alternative=attempt.selected_alternative,
        is_correct=attempt.is_correct,
        response_time_seconds=attempt.response_time_seconds,
        confidence_level=attempt.confidence_level,
        created_at=attempt.created_at,
    )
