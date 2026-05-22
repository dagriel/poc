from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db_session
from app.models.attempt import Attempt
from app.models.question import Question
from app.models.session import Session
from app.modules.diagnostics.schemas import DiagnosticSummary

router = APIRouter()


@router.get("/{session_id}", response_model=DiagnosticSummary)
async def get_session_diagnostics(
    session_id: str,
    db_session: AsyncSession = Depends(get_db_session),
) -> DiagnosticSummary:
    session = await db_session.get(Session, UUID(session_id))
    if session is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sessão não encontrada.")

    query = (
        select(Attempt, Question)
        .join(Question, Attempt.question_id == Question.id)
        .where(Attempt.session_id == session.id)
    )
    rows = (await db_session.execute(query)).all()

    if not rows:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Nenhuma tentativa encontrada para esta sessão.",
        )

    total_attempts = len(rows)
    correct_attempts = 0
    slow_attempts = 0
    fragile_corrects = 0
    impulsive_errors = 0
    topic_errors: dict[str, int] = {}

    for attempt, question in rows:
        if attempt.is_correct:
            correct_attempts += 1
            if attempt.response_time_seconds >= 90 or attempt.confidence_level <= 2:
                fragile_corrects += 1
        else:
            topic_errors[question.topic] = topic_errors.get(question.topic, 0) + 1
            if attempt.response_time_seconds <= 30 and attempt.confidence_level >= 4:
                impulsive_errors += 1

        if attempt.response_time_seconds >= 90:
            slow_attempts += 1

    accuracy_rate = round(correct_attempts / total_attempts, 2)
    slow_rate = round(slow_attempts / total_attempts, 2)
    fragile_correct_rate = round(fragile_corrects / total_attempts, 2)
    impulsive_error_rate = round(impulsive_errors / total_attempts, 2)

    weakest_topic = (
        max(topic_errors.items(), key=lambda item: item[1])[0]
        if topic_errors
        else "interpretação contextual"
    )

    strongest_signal = "interpretação sob pressão de tempo"
    if impulsive_error_rate >= 0.3:
        strongest_signal = "erro impulsivo com excesso de confiança"
    elif fragile_correct_rate >= 0.3:
        strongest_signal = "acerto frágil com baixa estabilidade"
    elif slow_rate >= 0.4:
        strongest_signal = "lentidão decisória em itens contextualizados"

    explanation = (
        f"Sua sessão mostrou maior perda em {weakest_topic}, combinando tempo, confiança "
        f"e precisão de resposta. O sinal dominante foi {strongest_signal}."
    )

    return DiagnosticSummary(
        session_id=session_id,
        total_attempts=total_attempts,
        accuracy_rate=accuracy_rate,
        slow_rate=slow_rate,
        fragile_correct_rate=fragile_correct_rate,
        impulsive_error_rate=impulsive_error_rate,
        strongest_signal=strongest_signal,
        explanation=explanation,
        recommendation_topic=weakest_topic,
        recommendation_difficulty="média",
        recommendation_size=8,
        recommendation_focus="velocidade com interpretação contextual",
    )
