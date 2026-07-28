import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.procurement import ProcurementItem

class ProcurementRepository(BaseRepository[ProcurementItem]):
    def __init__(self, db: AsyncSession):
        super().__init__(ProcurementItem, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[ProcurementItem]:
        result = await self.db.execute(select(ProcurementItem).where(ProcurementItem.project_id == project_id))
        return result.scalars().all()
