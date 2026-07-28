from typing import Optional
from supabase import create_client, Client
from app.core.config import settings
from app.core.logging import logger

class StorageService:
    """
    Supabase Storage integration service layer.
    Handles bucket file uploads and public URL generation.
    """
    def __init__(self, bucket_name: str = "documents"):
        self.bucket_name = bucket_name
        self.supabase_url = settings.SUPABASE_URL
        self.supabase_key = settings.SUPABASE_KEY
        self.client: Optional[Client] = None

        if self.supabase_url and not self.supabase_url.startswith("https://your-supabase"):
            try:
                self.client = create_client(self.supabase_url, self.supabase_key)
            except Exception as e:
                logger.warning(f"Could not initialize live Supabase client: {e}")

    async def upload_file(self, file_name: str, file_content: bytes, content_type: str = "application/pdf") -> str:
        """
        Uploads file to Supabase Storage bucket and returns storage object path.
        """
        file_path = f"{self.bucket_name}/{file_name}"
        if self.client:
            try:
                logger.info(f"Uploading file {file_name} to Supabase Storage bucket '{self.bucket_name}'...")
                # Pass file_name (relative path within bucket) to avoid duplicate bucket prefix in URL path
                res = self.client.storage.from_(self.bucket_name).upload(
                    file_name,
                    file_content,
                    file_options={"content-type": content_type, "upsert": "true"}
                )
                logger.info(f"Successfully uploaded to Supabase Storage: {res}")
                return file_path
            except Exception as e:
                logger.error(f"Supabase Storage upload failed: {e}. Falling back to local storage reference.")
        
        logger.info(f"Simulating upload for file: {file_name} in Supabase bucket: {self.bucket_name}")
        return file_path

    async def get_public_url(self, file_path: str) -> str:
        """
        Generates public URL for a file stored in Supabase Storage.
        """
        clean_path = file_path[len(self.bucket_name) + 1:] if file_path.startswith(f"{self.bucket_name}/") else file_path
        if self.client:
            try:
                return self.client.storage.from_(self.bucket_name).get_public_url(clean_path)
            except Exception as e:
                logger.warning(f"Failed to fetch public URL from Supabase SDK: {e}")
        
        return f"{self.supabase_url}/storage/v1/object/public/{self.bucket_name}/{clean_path}"
