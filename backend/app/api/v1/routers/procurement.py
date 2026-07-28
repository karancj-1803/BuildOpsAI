import uuid
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.procurement import ProcurementItemCreate, ProcurementItemUpdate, ProcurementItemResponse
from app.services.procurement_service import ProcurementService
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/procurement", tags=["Procurement"])

@router.get("", response_model=List[ProcurementItemResponse])
async def list_procurement_items(
    project_id: uuid.UUID | None = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    List purchase orders and material procurement items.
    """
    service = ProcurementService(db)
    return await service.list_procurement_items(project_id=project_id, skip=skip, limit=limit)

@router.post("", response_model=ProcurementItemResponse, status_code=status.HTTP_201_CREATED)
async def create_procurement_item(
    item_in: ProcurementItemCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Issue a new vendor purchase order.
    """
    service = ProcurementService(db)
    return await service.create_procurement_item(item_in, current_user_id=current_user.id)

@router.get("/{item_id}", response_model=ProcurementItemResponse)
async def get_procurement_item(
    item_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get vendor PO details by ID.
    """
    service = ProcurementService(db)
    return await service.get_procurement_item(item_id)

@router.put("/{item_id}", response_model=ProcurementItemResponse)
async def update_procurement_item(
    item_id: uuid.UUID,
    item_in: ProcurementItemUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Update PO delivery status or cost.
    """
    service = ProcurementService(db)
    return await service.update_procurement_item(item_id, item_in)

@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_procurement_item(
    item_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Cancel / Delete purchase order item.
    """
    service = ProcurementService(db)
    await service.delete_procurement_item(item_id)
