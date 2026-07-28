import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict
from app.models.document import DocumentCategory

class DocumentBase(BaseModel):
    title: str
    category: DocumentCategory = DocumentCategory.BLUEPRINT
    version: str = "v1.0"

class DocumentCreate(DocumentBase):
    project_id: uuid.UUID
    file_path: str
    file_size: str = "0 MB"
    author_name: str | None = None

class DocumentResponse(DocumentBase):
    id: uuid.UUID
    project_id: uuid.UUID
    file_path: str
    file_size: str
    author_name: str | None = None
    created_by: uuid.UUID | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
