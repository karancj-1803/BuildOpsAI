import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.procurement_repository import ProcurementRepository
from app.schemas.procurement import ProcurementItemCreate, ProcurementItemUpdate, ProcurementItemResponse
from app.core.exceptions import NotFoundException

class ProcurementService:
    def __init__(self, db: AsyncSession):
        self.procurement_repo = ProcurementRepository(db)

    async def create_procurement_item(self, item_in: ProcurementItemCreate, current_user_id: uuid.UUID) -> ProcurementItemResponse:
        data = item_in.model_dump()
        data["created_by"] = current_user_id
        item = await self.procurement_repo.create(data)
        return ProcurementItemResponse.model_validate(item)

    async def get_procurement_item(self, item_id: uuid.UUID) -> ProcurementItemResponse:
        item = await self.procurement_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Procurement item with ID {item_id} not found")
        return ProcurementItemResponse.model_validate(item)

    async def list_procurement_items(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[ProcurementItemResponse]:
        if project_id:
            items = await self.procurement_repo.get_by_project(project_id)
        else:
            items = await self.procurement_repo.get_multi(skip=skip, limit=limit)
        return [ProcurementItemResponse.model_validate(p) for p in items]

    async def update_procurement_item(self, item_id: uuid.UUID, item_in: ProcurementItemUpdate) -> ProcurementItemResponse:
        item = await self.procurement_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Procurement item with ID {item_id} not found")
        updated = await self.procurement_repo.update(item, item_in.model_dump(exclude_unset=True))
        return ProcurementItemResponse.model_validate(updated)

    async def delete_procurement_item(self, item_id: uuid.UUID) -> bool:
        item = await self.procurement_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Procurement item with ID {item_id} not found")
        return await self.procurement_repo.remove(item_id)
