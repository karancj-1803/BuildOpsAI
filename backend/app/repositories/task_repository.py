import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.orm import joinedload
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.task import Task

class TaskRepository(BaseRepository[Task]):
    def __init__(self, db: AsyncSession):
        super().__init__(Task, db)

    async def get_all(self, skip: int = 0, limit: int = 100) -> Sequence[Task]:
        result = await self.db.execute(
            select(Task)
            .options(joinedload(Task.project), joinedload(Task.assignee))
            .offset(skip)
            .limit(limit)
        )
        return result.scalars().all()

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[Task]:
        result = await self.db.execute(
            select(Task)
            .where(Task.project_id == project_id)
            .options(joinedload(Task.project), joinedload(Task.assignee))
        )
        return result.scalars().all()

    async def get_by_id(self, id: uuid.UUID) -> Task | None:
        result = await self.db.execute(
            select(Task)
            .where(Task.id == id)
            .options(joinedload(Task.project), joinedload(Task.assignee))
        )
        return result.scalars().first()
