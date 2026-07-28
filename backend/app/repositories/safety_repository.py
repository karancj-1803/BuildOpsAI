import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.safety import SafetyReport

class SafetyRepository(BaseRepository[SafetyReport]):
    def __init__(self, db: AsyncSession):
        super().__init__(SafetyReport, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[SafetyReport]:
        result = await self.db.execute(select(SafetyReport).where(SafetyReport.project_id == project_id))
        return result.scalars().all()
