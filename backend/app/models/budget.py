import uuid
from sqlalchemy import String, Numeric, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import TimeStampedBaseModel

class BudgetItem(TimeStampedBaseModel):
    __tablename__ = "budget_items"

    category: Mapped[str] = mapped_column(String(255), nullable=False)
    allocated: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)
    spent: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)
    committed: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)

    # Foreign Keys
    project_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("projects.id"), index=True, nullable=False)
    created_by: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    # Relationships
    project = relationship("Project", back_populates="budget_items")
