import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.budget_repository import BudgetRepository
from app.schemas.budget import BudgetItemCreate, BudgetItemUpdate, BudgetItemResponse
from app.core.exceptions import NotFoundException

class BudgetService:
    def __init__(self, db: AsyncSession):
        self.budget_repo = BudgetRepository(db)

    async def create_budget_item(self, item_in: BudgetItemCreate, current_user_id: uuid.UUID) -> BudgetItemResponse:
        data = item_in.model_dump()
        data["created_by"] = current_user_id
        item = await self.budget_repo.create(data)
        return BudgetItemResponse.model_validate(item)

    async def get_budget_item(self, item_id: uuid.UUID) -> BudgetItemResponse:
        item = await self.budget_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Budget item with ID {item_id} not found")
        return BudgetItemResponse.model_validate(item)

    async def list_budget_items(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[BudgetItemResponse]:
        if project_id:
            items = await self.budget_repo.get_by_project(project_id)
        else:
            items = await self.budget_repo.get_multi(skip=skip, limit=limit)
        return [BudgetItemResponse.model_validate(b) for b in items]

    async def update_budget_item(self, item_id: uuid.UUID, item_in: BudgetItemUpdate) -> BudgetItemResponse:
        item = await self.budget_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Budget item with ID {item_id} not found")
        updated = await self.budget_repo.update(item, item_in.model_dump(exclude_unset=True))
        return BudgetItemResponse.model_validate(updated)

    async def delete_budget_item(self, item_id: uuid.UUID) -> bool:
        item = await self.budget_repo.get(item_id)
        if not item:
            raise NotFoundException(f"Budget item with ID {item_id} not found")
        return await self.budget_repo.remove(item_id)
