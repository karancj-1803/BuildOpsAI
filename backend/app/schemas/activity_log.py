import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class ActivityLogBase(BaseModel):
    action: str
    entity_type: str
    entity_id: str | None = None
    details: str | None = None

class ActivityLogCreate(ActivityLogBase):
    user_id: uuid.UUID | None = None
    project_id: uuid.UUID | None = None

class ActivityLogResponse(ActivityLogBase):
    id: uuid.UUID
    user_id: uuid.UUID | None = None
    project_id: uuid.UUID | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
