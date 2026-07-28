import uuid
from typing import Sequence
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.base import BaseRepository
from app.models.document import Document

class DocumentRepository(BaseRepository[Document]):
    def __init__(self, db: AsyncSession):
        super().__init__(Document, db)

    async def get_by_project(self, project_id: uuid.UUID) -> Sequence[Document]:
        result = await self.db.execute(select(Document).where(Document.project_id == project_id))
        return result.scalars().all()
