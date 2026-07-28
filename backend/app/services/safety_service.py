import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.safety_repository import SafetyRepository
from app.schemas.safety import SafetyReportCreate, SafetyReportUpdate, SafetyReportResponse
from app.core.exceptions import NotFoundException

class SafetyService:
    def __init__(self, db: AsyncSession):
        self.safety_repo = SafetyRepository(db)

    async def create_safety_report(self, report_in: SafetyReportCreate, current_user_id: uuid.UUID) -> SafetyReportResponse:
        data = report_in.model_dump()
        data["created_by"] = current_user_id
        if not data.get("inspector_id"):
            data["inspector_id"] = current_user_id
        report = await self.safety_repo.create(data)
        return SafetyReportResponse.model_validate(report)

    async def get_safety_report(self, report_id: uuid.UUID) -> SafetyReportResponse:
        report = await self.safety_repo.get(report_id)
        if not report:
            raise NotFoundException(f"Safety report with ID {report_id} not found")
        return SafetyReportResponse.model_validate(report)

    async def list_safety_reports(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[SafetyReportResponse]:
        if project_id:
            reports = await self.safety_repo.get_by_project(project_id)
        else:
            reports = await self.safety_repo.get_multi(skip=skip, limit=limit)
        return [SafetyReportResponse.model_validate(r) for r in reports]

    async def update_safety_report(self, report_id: uuid.UUID, report_in: SafetyReportUpdate) -> SafetyReportResponse:
        report = await self.safety_repo.get(report_id)
        if not report:
            raise NotFoundException(f"Safety report with ID {report_id} not found")
        updated = await self.safety_repo.update(report, report_in.model_dump(exclude_unset=True))
        return SafetyReportResponse.model_validate(updated)

    async def delete_safety_report(self, report_id: uuid.UUID) -> bool:
        report = await self.safety_repo.get(report_id)
        if not report:
            raise NotFoundException(f"Safety report with ID {report_id} not found")
        return await self.safety_repo.remove(report_id)
