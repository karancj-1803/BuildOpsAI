import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.activity_log_repository import ActivityLogRepository
from app.schemas.activity_log import ActivityLogCreate, ActivityLogResponse

class ActivityLogService:
    def __init__(self, db: AsyncSession):
        self.log_repo = ActivityLogRepository(db)

    async def log_activity(self, log_in: ActivityLogCreate) -> ActivityLogResponse:
        log = await self.log_repo.create(log_in.model_dump())
        return ActivityLogResponse.model_validate(log)

    async def list_logs(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[ActivityLogResponse]:
        if project_id:
            logs = await self.log_repo.get_by_project(project_id)
        else:
            logs = await self.log_repo.get_multi(skip=skip, limit=limit)
        return [ActivityLogResponse.model_validate(l) for l in logs]
