from typing import Literal

from sqlalchemy import Index, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Question(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "questions"
    __table_args__ = (
        Index("ix_questions_topic_cognitive_type_difficulty", "topic", "cognitive_type", "difficulty"),
    )

    exam_year: Mapped[int] = mapped_column(nullable=False)
    question_number: Mapped[int] = mapped_column(nullable=False)
    subject: Mapped[str] = mapped_column(String(100), nullable=False, default="Matemática")
    topic: Mapped[str] = mapped_column(String(100), nullable=False)
    cognitive_type: Mapped[str] = mapped_column(String(50), nullable=False)
    difficulty: Mapped[Literal["fácil", "média", "difícil"]] = mapped_column(String(20), nullable=False)
    stem_text: Mapped[str] = mapped_column(Text, nullable=False)
    image_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    official_answer: Mapped[str] = mapped_column(String(1), nullable=False)

    alternatives = relationship(
        "Alternative",
        back_populates="question",
        cascade="all, delete-orphan",
    )
