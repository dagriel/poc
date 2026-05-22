from uuid import UUID

from fastapi import APIRouter, Query

from app.modules.questions.schemas import QuestionListItem, QuestionResponse

router = APIRouter()


MOCK_QUESTIONS = [
    QuestionResponse(
        id="0f6b2ea2-6fc3-4400-81af-0c17786ce93f",
        topic="porcentagem",
        cognitive_type="interpretação",
        difficulty="média",
        stem_text="Uma loja oferece desconto progressivo sobre um produto. Qual é o preço final?",
        image_url=None,
        official_answer="B",
        alternatives=[
            {"letter": "A", "content": "R$ 80,00"},
            {"letter": "B", "content": "R$ 72,00"},
            {"letter": "C", "content": "R$ 75,00"},
            {"letter": "D", "content": "R$ 78,00"},
            {"letter": "E", "content": "R$ 70,00"},
        ],
    ),
]


@router.get("", summary="List questions", response_model=list[QuestionListItem])
async def list_questions(
    topic: str | None = Query(default=None),
    cognitive_type: str | None = Query(default=None),
    difficulty: str | None = Query(default=None),
) -> list[QuestionListItem]:
    items = [
        QuestionListItem(
            id=question.id,
            topic=question.topic,
            cognitive_type=question.cognitive_type,
            difficulty=question.difficulty,
            stem_preview=question.stem_text[:120],
        )
        for question in MOCK_QUESTIONS
        if (topic is None or question.topic == topic)
        and (cognitive_type is None or question.cognitive_type == cognitive_type)
        and (difficulty is None or question.difficulty == difficulty)
    ]
    return items


@router.get("/{question_id}", summary="Get question", response_model=QuestionResponse)
async def get_question(question_id: UUID) -> QuestionResponse:
    for question in MOCK_QUESTIONS:
        if question.id == question_id:
            return question
    raise ValueError("Question not found")
