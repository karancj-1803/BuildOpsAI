import uuid
from datetime import date, datetime
from pydantic import BaseModel, ConfigDict
from app.models.project import ProjectStatus
from app.schemas.user import UserResponse

class ProjectBase(BaseModel):
    name: str
    code: str
    location: str
    start_date: date
    target_end_date: date
    budget: float = 0.0
    status: ProjectStatus = ProjectStatus.ON_TRACK
    active_workforce: int = 0

class ProjectCreate(ProjectBase):
    manager_id: uuid.UUID | None = None

class ProjectUpdate(BaseModel):
    name: str | None = None
    location: str | None = None
    start_date: date | None = None
    target_end_date: date | None = None
    budget: float | None = None
    spent: float | None = None
    progress: int | None = None
    status: ProjectStatus | None = None
    active_workforce: int | None = None
    manager_id: uuid.UUID | None = None

class ProjectResponse(ProjectBase):
    id: uuid.UUID
    spent: float
    progress: int
    manager_id: uuid.UUID | None = None
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
