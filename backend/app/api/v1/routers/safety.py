import uuid
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.safety import SafetyReportCreate, SafetyReportUpdate, SafetyReportResponse
from app.services.safety_service import SafetyService
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/safety", tags=["Safety"])

@router.get("", response_model=List[SafetyReportResponse])
async def list_safety_reports(
    project_id: uuid.UUID | None = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    List safety inspection reports and incident logs.
    """
    service = SafetyService(db)
    return await service.list_safety_reports(project_id=project_id, skip=skip, limit=limit)

@router.post("", response_model=SafetyReportResponse, status_code=status.HTTP_201_CREATED)
async def create_safety_report(
    report_in: SafetyReportCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Submit a site safety observation or near-miss incident report.
    """
    service = SafetyService(db)
    return await service.create_safety_report(report_in, current_user_id=current_user.id)

@router.get("/{report_id}", response_model=SafetyReportResponse)
async def get_safety_report(
    report_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get safety report details.
    """
    service = SafetyService(db)
    return await service.get_safety_report(report_id)

@router.put("/{report_id}", response_model=SafetyReportResponse)
async def update_safety_report(
    report_id: uuid.UUID,
    report_in: SafetyReportUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Update safety report resolution status or investigation details.
    """
    service = SafetyService(db)
    return await service.update_safety_report(report_id, report_in)

@router.delete("/{report_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_safety_report(
    report_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Delete a safety report record.
    """
    service = SafetyService(db)
    await service.delete_safety_report(report_id)
