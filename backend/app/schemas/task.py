import uuid
from datetime import date, datetime
from pydantic import BaseModel, ConfigDict
from app.models.task import TaskPriority, TaskStatus

class TaskBase(BaseModel):
    title: str
    description: str | None = None
    due_date: date
    priority: TaskPriority = TaskPriority.HIGH
    status: TaskStatus = TaskStatus.TO_DO
    category: str = "General"

class TaskCreate(TaskBase):
    project_id: uuid.UUID
    assignee_id: uuid.UUID | None = None

class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    due_date: date | None = None
    priority: TaskPriority | None = None
    status: TaskStatus | None = None
    category: str | None = None
    assignee_id: uuid.UUID | None = None

class ProjectSimpleResponse(BaseModel):
    id: uuid.UUID
    name: str
    code: str

    model_config = ConfigDict(from_attributes=True)

class TaskResponse(TaskBase):
    id: uuid.UUID
    project_id: uuid.UUID
    project: ProjectSimpleResponse | None = None
    assignee_id: uuid.UUID | None = None
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
