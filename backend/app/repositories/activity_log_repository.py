import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.activity_log import ActivityLog

class ActivityLogRepository(BaseRepository[ActivityLog]):
    def __init__(self, db: AsyncSession):
        super().__init__(ActivityLog, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[ActivityLog]:
        result = await self.db.execute(select(ActivityLog).where(ActivityLog.project_id == project_id))
        return result.scalars().all()
