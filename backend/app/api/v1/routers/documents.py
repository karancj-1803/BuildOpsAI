import uuid
from typing import List
from fastapi import APIRouter, Depends, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.document import DocumentResponse
from app.services.document_service import DocumentService
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/documents", tags=["Documents"])

@router.get("", response_model=List[DocumentResponse])
async def list_documents(
    project_id: uuid.UUID | None = None,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    List blueprints, permits, contracts, and site logs.
    """
    service = DocumentService(db)
    return await service.list_documents(project_id=project_id, skip=skip, limit=limit)

@router.post("/upload", response_model=DocumentResponse, status_code=status.HTTP_201_CREATED)
async def upload_document(
    project_id: uuid.UUID = Form(...),
    title: str = Form(...),
    category: str = Form("Blueprint"),
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Upload document placeholder endpoint (Integrates with Supabase Storage). No AI processing.
    """
    service = DocumentService(db)
    content = await file.read()
    return await service.upload_document(
        project_id=project_id,
        title=title,
        category=category,
        file_name=file.filename or title,
        file_content=content,
        current_user_id=current_user.id,
        author_name=current_user.full_name
    )

@router.get("/{document_id}", response_model=DocumentResponse)
async def get_document(
    document_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get document metadata details by ID.
    """
    service = DocumentService(db)
    return await service.get_document(document_id)
