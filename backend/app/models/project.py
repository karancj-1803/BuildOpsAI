import uuid
import enum
from datetime import date
from sqlalchemy import String, Numeric, Enum, ForeignKey, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import TimeStampedBaseModel

class ProjectStatus(str, enum.Enum):
    ON_TRACK = "On Track"
    AT_RISK = "At Risk"
    DELAYED = "Delayed"
    COMPLETED = "Completed"

class Project(TimeStampedBaseModel):
    __tablename__ = "projects"

    name: Mapped[str] = mapped_column(String(255), index=True, nullable=False)
    code: Mapped[str] = mapped_column(String(100), unique=True, index=True, nullable=False)
    location: Mapped[str] = mapped_column(String(255), nullable=False)
    start_date: Mapped[date] = mapped_column(nullable=False)
    target_end_date: Mapped[date] = mapped_column(nullable=False)
    budget: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)
    spent: Mapped[float] = mapped_column(Numeric(15, 2), default=0.0, nullable=False)
    progress: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    status: Mapped[ProjectStatus] = mapped_column(Enum(ProjectStatus), default=ProjectStatus.ON_TRACK, nullable=False)
    active_workforce: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    # Foreign Keys
    manager_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    created_by: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    # Relationships
    manager = relationship("User", foreign_keys=[manager_id], back_populates="managed_projects")
    tasks = relationship("Task", back_populates="project", cascade="all, delete-orphan")
    budget_items = relationship("BudgetItem", back_populates="project", cascade="all, delete-orphan")
    procurement_items = relationship("ProcurementItem", back_populates="project", cascade="all, delete-orphan")
    safety_reports = relationship("SafetyReport", back_populates="project", cascade="all, delete-orphan")
    documents = relationship("Document", back_populates="project", cascade="all, delete-orphan")
