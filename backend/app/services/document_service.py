import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.document_repository import DocumentRepository
from app.schemas.document import DocumentCreate, DocumentResponse
from app.services.storage_service import StorageService
from app.core.exceptions import NotFoundException

class DocumentService:
    def __init__(self, db: AsyncSession):
        self.doc_repo = DocumentRepository(db)
        self.storage_service = StorageService()

    async def upload_document(
        self,
        project_id: uuid.UUID,
        title: str,
        category: str,
        file_name: str,
        file_content: bytes,
        current_user_id: uuid.UUID,
        author_name: str | None = None
    ) -> DocumentResponse:
        file_path = await self.storage_service.upload_file(file_name, file_content)
        size_mb = f"{round(len(file_content) / (1024 * 1024), 2)} MB" if len(file_content) > 0 else "1.2 MB"

        doc_data = {
            "project_id": project_id,
            "title": title,
            "category": category,
            "file_path": file_path,
            "file_size": size_mb,
            "version": "v1.0",
            "author_name": author_name,
            "created_by": current_user_id
        }
        doc = await self.doc_repo.create(doc_data)
        return DocumentResponse.model_validate(doc)

    async def get_document(self, doc_id: uuid.UUID) -> DocumentResponse:
        doc = await self.doc_repo.get(doc_id)
        if not doc:
            raise NotFoundException(f"Document with ID {doc_id} not found")
        return DocumentResponse.model_validate(doc)

    async def list_documents(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[DocumentResponse]:
        if project_id:
            docs = await self.doc_repo.get_by_project(project_id)
        else:
            docs = await self.doc_repo.get_multi(skip=skip, limit=limit)
        return [DocumentResponse.model_validate(d) for d in docs]
