import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.budget import BudgetItem

class BudgetRepository(BaseRepository[BudgetItem]):
    def __init__(self, db: AsyncSession):
        super().__init__(BudgetItem, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[BudgetItem]:
        result = await self.db.execute(select(BudgetItem).where(BudgetItem.project_id == project_id))
        return result.scalars().all()
