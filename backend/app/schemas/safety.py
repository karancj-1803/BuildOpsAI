import uuid
from datetime import date, datetime
from pydantic import BaseModel, ConfigDict
from app.models.safety import IncidentSeverity, IncidentStatus

class SafetyReportBase(BaseModel):
    title: str
    description: str | None = None
    severity: IncidentSeverity = IncidentSeverity.NEAR_MISS
    status: IncidentStatus = IncidentStatus.OPEN
    inspection_date: date

class SafetyReportCreate(SafetyReportBase):
    project_id: uuid.UUID
    inspector_id: uuid.UUID | None = None

class SafetyReportUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    severity: IncidentSeverity | None = None
    status: IncidentStatus | None = None
    inspection_date: date | None = None
    inspector_id: uuid.UUID | None = None

class SafetyReportResponse(SafetyReportBase):
    id: uuid.UUID
    project_id: uuid.UUID
    inspector_id: uuid.UUID | None = None
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
