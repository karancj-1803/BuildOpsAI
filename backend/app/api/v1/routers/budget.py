import uuid
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.budget import BudgetItemCreate, BudgetItemUpdate, BudgetItemResponse
from app.services.budget_service import BudgetService
from app.api.dependencies.auth import get_current_user, require_roles
from app.models.user import User, UserRole

router = APIRouter(prefix="/budget", tags=["Budget"])

@router.get("", response_model=List[BudgetItemResponse])
async def list_budget_items(
    project_id: uuid.UUID | None = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    List budget allocation line items.
    """
    service = BudgetService(db)
    return await service.list_budget_items(project_id=project_id, skip=skip, limit=limit)

@router.post("", response_model=BudgetItemResponse, status_code=status.HTTP_201_CREATED)
async def create_budget_item(
    item_in: BudgetItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_roles([UserRole.ADMIN, UserRole.PROJECT_MANAGER]))
):
    """
    Add a budget line item (Requires Admin or Project Manager role).
    """
    service = BudgetService(db)
    return await service.create_budget_item(item_in, current_user_id=current_user.id)

@router.get("/{item_id}", response_model=BudgetItemResponse)
async def get_budget_item(
    item_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get specific budget line item by ID.
    """
    service = BudgetService(db)
    return await service.get_budget_item(item_id)

@router.put("/{item_id}", response_model=BudgetItemResponse)
async def update_budget_item(
    item_id: uuid.UUID,
    item_in: BudgetItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_roles([UserRole.ADMIN, UserRole.PROJECT_MANAGER]))
):
    """
    Update budget line item expenditures or commitments.
    """
    service = BudgetService(db)
    return await service.update_budget_item(item_id, item_in)

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_budget_item(
    item_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(require_roles([UserRole.ADMIN]))
):
    """
    Delete a budget line item (Admin only).
    """
    service = BudgetService(db)
    await service.delete_budget_item(item_id)
