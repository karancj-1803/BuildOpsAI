import uuid
import enum
from sqlalchemy import String, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import TimeStampedBaseModel

class DocumentCategory(str, enum.Enum):
    BLUEPRINT = "Blueprint"
    CONTRACT = "Contract"
    PERMIT = "Permit"
    SAFETY_LOG = "Safety Log"
    INVOICE = "Invoice"

class Document(TimeStampedBaseModel):
    __tablename__ = "documents"

    title: Mapped[str] = mapped_column(String(255), nullable=False)
    category: Mapped[DocumentCategory] = mapped_column(Enum(DocumentCategory), default=DocumentCategory.BLUEPRINT, nullable=False)
    file_path: Mapped[str] = mapped_column(String(500), nullable=False)
    file_size: Mapped[str] = mapped_column(String(50), nullable=False, default="0 MB")
    version: Mapped[str] = mapped_column(String(50), default="v1.0", nullable=False)
    author_name: Mapped[str] = mapped_column(String(255), nullable=True)

    # Foreign Keys
    project_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("projects.id"), index=True, nullable=False)
    created_by: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)

    # Relationships
    project = relationship("Project", back_populates="documents")
