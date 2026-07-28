import uuid
import enum
from datetime import date
from sqlalchemy import String, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import TimeStampedBaseModel

class IncidentSeverity(str, enum.Enum):
    NEAR_MISS = "Near Miss"
    MINOR = "Minor"
    MODERATE = "Moderate"
    SEVERE = "Severe"

class IncidentStatus(str, enum.Enum):
    OPEN = "Open"
    UNDER_INVESTIGATION = "Under Investigation"
    RESOLVED = "Resolved"

class SafetyReport(TimeStampedBaseModel):
    __tablename__ = "safety_reports"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    severity: Mapped[IncidentSeverity] = mapped_column(Enum(IncidentSeverity), default=IncidentSeverity.NEAR_MISS, nullable=False)
    status: Mapped[IncidentStatus] = mapped_column(Enum(IncidentStatus), default=IncidentStatus.OPEN, nullable=False)
    inspection_date: Mapped[date] = mapped_column(nullable=False)

    # Foreign Keys
    project_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("projects.id"), index=True, nullable=False)
    inspector_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    created_by: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    # Relationships
    project = relationship("Project", back_populates="safety_reports")
    inspector = relationship("User", foreign_keys=[inspector_id])
