import uuid
from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.activity_log import ActivityLogResponse
from app.services.activity_log_service import ActivityLogService
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/activity-logs", tags=["Activity Logs"])

@router.get("", response_model=List[ActivityLogResponse])
async def list_activity_logs(
    project_id: uuid.UUID | None = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Read-only activity log timeline for site operations.
    """
    service = ActivityLogService(db)
    return await service.list_logs(project_id=project_id, skip=skip, limit=limit)
