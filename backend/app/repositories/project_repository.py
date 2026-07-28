import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.project import Project

class ProjectRepository(BaseRepository[Project]):
    def __init__(self, db: AsyncSession):
        super().__init__(Project, db)

    async def get_by_code(self, code: str) -> Project | None:
        result = await self.db.execute(select(Project).where(Project.code == code))
        return result.scalars().first()

    async def get_by_manager(self, manager_id: uuid.UUID) -> Sequence[Project]:
        result = await self.db.execute(select(Project).where(Project.manager_id == manager_id))
        return result.scalars().all()
