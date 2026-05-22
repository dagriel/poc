import logging
from datetime import UTC, datetime
from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db_session
from app.models.telemetry_event import TelemetryEvent
from app.modules.telemetry.schemas import TelemetryEventCreate, TelemetryEventResponse

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/events", response_model=TelemetryEventResponse, status_code=status.HTTP_202_ACCEPTED)
async def create_telemetry_event(
    payload: TelemetryEventCreate,
    db_session: AsyncSession = Depends(get_db_session),
) -> TelemetryEventResponse:
    occurred_at = payload.occurred_at or datetime.now(UTC)

    event = TelemetryEvent(
        user_id=UUID(payload.user_id) if payload.user_id else None,
        session_id=UUID(payload.session_id) if payload.session_id else None,
        event_name=payload.event_name,
        event_version=payload.event_version,
        payload=payload.payload,
        occurred_at=occurred_at,
    )

    db_session.add(event)
    await db_session.commit()

    logger.info(
        "telemetry_event_persisted",
        extra={
            "event_name": payload.event_name,
            "event_version": payload.event_version,
            "user_id": payload.user_id,
            "session_id": payload.session_id,
        },
    )
    return TelemetryEventResponse(accepted=True, event_name=payload.event_name)
