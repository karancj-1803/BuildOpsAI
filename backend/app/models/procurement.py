import uuid
import enum
from datetime import date
from sqlalchemy import String, Numeric, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import TimeStampedBaseModel

class ProcurementStatus(str, enum.Enum):
    ORDER_CONFIRMED = "Order Confirmed"
    CUSTOM_FABRICATION = "Custom Fabrication"
    IN_TRANSIT = "In Transit"
    DELIVERED = "Delivered"

class ProcurementItem(TimeStampedBaseModel):
    __tablename__ = "procurement_items"

    po_number: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    vendor: Mapped[str] = mapped_column(String(255), nullable=False)
    item: Mapped[str] = mapped_column(String(255), nullable=False)
    cost: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)
    delivery_date: Mapped[date] = mapped_column(nullable=False)
    status: Mapped[ProcurementStatus] = mapped_column(Enum(ProcurementStatus), default=ProcurementStatus.ORDER_CONFIRMED, nullable=False)

    # Foreign Keys
    project_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("projects.id"), index=True, nullable=False)
    created_by: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    # Relationships
    project = relationship("Project", back_populates="procurement_items")
