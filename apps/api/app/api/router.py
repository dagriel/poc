from fastapi import APIRouter

from app.modules.health.routes import router as health_router
from app.modules.questions.routes import router as questions_router
from app.modules.telemetry.routes import router as telemetry_router
from app.modules.users.routes import router as users_router
from app.modules.sessions.routes import router as sessions_router
from app.modules.attempts.routes import router as attempts_router
from app.modules.diagnostics.routes import router as diagnostics_router

api_router = APIRouter()
api_router.include_router(health_router, prefix="/health", tags=["health"])
api_router.include_router(questions_router, prefix="/questions", tags=["questions"])
api_router.include_router(telemetry_router, prefix="/telemetry", tags=["telemetry"])
api_router.include_router(users_router, prefix="/users", tags=["users"])
api_router.include_router(sessions_router, prefix="/sessions", tags=["sessions"])
api_router.include_router(attempts_router, prefix="/attempts", tags=["attempts"])
api_router.include_router(diagnostics_router, prefix="/diagnostics", tags=["diagnostics"])
