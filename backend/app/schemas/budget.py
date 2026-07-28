import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict

class BudgetItemBase(BaseModel):
    category: str
    allocated: float = 0.0
    spent: float = 0.0
    committed: float = 0.0

class BudgetItemCreate(BudgetItemBase):
    project_id: uuid.UUID

class BudgetItemUpdate(BaseModel):
    category: str | None = None
    allocated: float | None = None
    spent: float | None = None
    committed: float | None = None

class BudgetItemResponse(BudgetItemBase):
    id: uuid.UUID
    project_id: uuid.UUID
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
