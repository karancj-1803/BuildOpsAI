from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import get_db
from app.schemas.user import UserCreate, UserResponse, Token
from app.services.auth_service import AuthService
from app.api.dependencies.auth import get_current_user
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    """
    Register a new user account (Admin, Project Manager, or Site Engineer).
    """
    service = AuthService(db)
    return await service.register_user(user_in)

@router.post("/login", response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db)
):
    """
    OAuth2 compatible token login. Get access token for subsequent requests.
    """
    service = AuthService(db)
    return await service.authenticate_user(email=form_data.username, password=form_data.password)

@router.get("/me", response_model=UserResponse)
async def get_current_user_profile(current_user: User = Depends(get_current_user)):
    """
    Get profile details for the authenticated user.
    """
    return UserResponse.model_validate(current_user)

@router.post("/logout", status_code=status.HTTP_200_OK)
async def logout(current_user: User = Depends(get_current_user)):
    """
    Logout placeholder for JWT token invalidation / client cleanup.
    """
    return {"message": "Successfully logged out"}

from fastapi import UploadFile, File
from app.services.storage_service import StorageService

@router.post("/avatar")
async def upload_avatar(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):
    """
    Upload user profile avatar image to Supabase 'avatars' storage bucket.
    """
    storage = StorageService(bucket_name="avatars")
    content = await file.read()
    file_ext = file.filename.split('.')[-1] if '.' in file.filename else 'png'
    file_name = f"user_{current_user.id}.{file_ext}"
    
    path = await storage.upload_file(file_name=file_name, file_content=content, content_type=file.content_type or "image/png")
    public_url = await storage.get_public_url(path)
    return {"avatar_url": public_url, "filename": file.filename}
