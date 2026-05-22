from sqlalchemy import delete
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.alternative import Alternative
from app.models.question import Question


QUESTIONS_SEED = [
    {
        "exam_year": 2024,
        "question_number": 1,
        "subject": "Matemática",
        "topic": "porcentagem",
        "cognitive_type": "interpretação",
        "difficulty": "média",
        "stem_text": "Uma loja concede 20% de desconto em um produto de R$ 90,00 e depois mais 10% sobre o novo valor. Qual é o preço final pago pelo cliente?",
        "image_url": None,
        "official_answer": "B",
        "alternatives": [
            {"letter": "A", "content": "R$ 72,90"},
            {"letter": "B", "content": "R$ 64,80"},
            {"letter": "C", "content": "R$ 70,20"},
            {"letter": "D", "content": "R$ 71,10"},
            {"letter": "E", "content": "R$ 68,40"},
        ],
    },
    {
        "exam_year": 2024,
        "question_number": 2,
        "subject": "Matemática",
        "topic": "gráficos",
        "cognitive_type": "gráfico",
        "difficulty": "média",
        "stem_text": "Um gráfico mostra o crescimento de uma população de bactérias dobrando a cada hora. Se havia 200 bactérias às 8h, quantas haverá às 11h?",
        "image_url": None,
        "official_answer": "C",
        "alternatives": [
            {"letter": "A", "content": "800"},
            {"letter": "B", "content": "1.200"},
            {"letter": "C", "content": "1.600"},
            {"letter": "D", "content": "2.400"},
            {"letter": "E", "content": "3.200"},
        ],
    },
    {
        "exam_year": 2024,
        "question_number": 3,
        "subject": "Matemática",
        "topic": "geometria",
        "cognitive_type": "modelagem",
        "difficulty": "difícil",
        "stem_text": "Uma caixa d'água cilíndrica tem raio interno de 1,5 m e altura de 2 m. Considerando π = 3, o volume máximo da caixa, em litros, é:",
        "image_url": None,
        "official_answer": "D",
        "alternatives": [
            {"letter": "A", "content": "9.000"},
            {"letter": "B", "content": "10.500"},
            {"letter": "C", "content": "12.000"},
            {"letter": "D", "content": "13.500"},
            {"letter": "E", "content": "15.000"},
        ],
    },
]


async def seed_questions(session: AsyncSession) -> None:
    await session.execute(delete(Alternative))
    await session.execute(delete(Question))

    for item in QUESTIONS_SEED:
        question = Question(
            exam_year=item["exam_year"],
            question_number=item["question_number"],
            subject=item["subject"],
            topic=item["topic"],
            cognitive_type=item["cognitive_type"],
            difficulty=item["difficulty"],
            stem_text=item["stem_text"],
            image_url=item["image_url"],
            official_answer=item["official_answer"],
        )
        session.add(question)
        await session.flush()

        for alternative in item["alternatives"]:
            session.add(
                Alternative(
                    question_id=question.id,
                    letter=alternative["letter"],
                    content=alternative["content"],
                )
            )

    await session.commit()
