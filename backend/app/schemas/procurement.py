import uuid
from datetime import date, datetime
from pydantic import BaseModel, ConfigDict
from app.models.procurement import ProcurementStatus

class ProcurementItemBase(BaseModel):
    po_number: str
    vendor: str
    item: str
    cost: float = 0.0
    delivery_date: date
    status: ProcurementStatus = ProcurementStatus.ORDER_CONFIRMED

class ProcurementItemCreate(ProcurementItemBase):
    project_id: uuid.UUID

class ProcurementItemUpdate(BaseModel):
    vendor: str | None = None
    item: str | None = None
    cost: float | None = None
    delivery_date: date | None = None
    status: ProcurementStatus | None = None

class ProcurementItemResponse(ProcurementItemBase):
    id: uuid.UUID
    project_id: uuid.UUID
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
