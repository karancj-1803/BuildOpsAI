import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.task import Task

class TaskRepository(BaseRepository[Task]):
    def __init__(self, db: AsyncSession):
        super().__init__(Task, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[Task]:
        result = await self.db.execute(select(Task).where(Task.project_id == project_id))
        return result.scalars().all()
