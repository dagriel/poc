from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import Select, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.db import get_db_session
from app.models.question import Question
from app.modules.questions.schemas import QuestionListItem, QuestionResponse

router = APIRouter()


@router.get("", summary="List questions", response_model=list[QuestionListItem])
async def list_questions(
    topic: str | None = Query(default=None),
    cognitive_type: str | None = Query(default=None),
    difficulty: str | None = Query(default=None),
    db_session: AsyncSession = Depends(get_db_session),
) -> list[QuestionListItem]:
    query: Select[tuple[Question]] = select(Question)

    if topic is not None:
        query = query.where(Question.topic == topic)
    if cognitive_type is not None:
        query = query.where(Question.cognitive_type == cognitive_type)
    if difficulty is not None:
        query = query.where(Question.difficulty == difficulty)

    query = query.order_by(Question.created_at.desc())

    result = await db_session.execute(query)
    questions = result.scalars().all()

    return [
        QuestionListItem(
            id=question.id,
            topic=question.topic,
            cognitive_type=question.cognitive_type,
            difficulty=question.difficulty,
            stem_preview=question.stem_text[:120],
        )
        for question in questions
    ]


@router.get("/{question_id}", summary="Get question", response_model=QuestionResponse)
async def get_question(
    question_id: UUID,
    db_session: AsyncSession = Depends(get_db_session),
) -> QuestionResponse:
    query = (
        select(Question)
        .options(selectinload(Question.alternatives))
        .where(Question.id == question_id)
    )
    result = await db_session.execute(query)
    question = result.scalar_one_or_none()

    if question is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Questão não encontrada.",
        )

    return QuestionResponse(
        id=question.id,
        topic=question.topic,
        cognitive_type=question.cognitive_type,
        difficulty=question.difficulty,
        stem_text=question.stem_text,
        image_url=question.image_url,
        official_answer=question.official_answer,
        alternatives=[
            {"letter": alternative.letter, "content": alternative.content}
            for alternative in sorted(question.alternatives, key=lambda item: item.letter)
        ],
    )
