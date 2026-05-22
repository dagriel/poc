from sqlalchemy import String

from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class User(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "users"

    target_course: Mapped[str] = mapped_column(String(50), nullable=False, default="Medicina")
    estimated_score_range: Mapped[str] = mapped_column(String(20), nullable=False)
    perceived_difficulty: Mapped[str] = mapped_column(String(50), nullable=False)
