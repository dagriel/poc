import logging

from fastapi import APIRouter, status

from app.modules.telemetry.schemas import TelemetryEventCreate, TelemetryEventResponse

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/events", response_model=TelemetryEventResponse, status_code=status.HTTP_202_ACCEPTED)
async def create_telemetry_event(payload: TelemetryEventCreate) -> TelemetryEventResponse:
    logger.info(
        "telemetry_event_received",
        extra={
            "event_name": payload.event_name,
            "event_version": payload.event_version,
            "user_id": payload.user_id,
            "session_id": payload.session_id,
        },
    )
    return TelemetryEventResponse(accepted=True, event_name=payload.event_name)
