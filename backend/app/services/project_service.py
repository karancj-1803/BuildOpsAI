import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.project_repository import ProjectRepository
from app.repositories.budget_repository import BudgetRepository
from app.schemas.project import ProjectCreate, ProjectUpdate, ProjectResponse
from app.core.exceptions import NotFoundException, BadRequestException
from app.models.project import Project

class ProjectService:
    def __init__(self, db: AsyncSession):
        self.project_repo = ProjectRepository(db)
        self.budget_repo = BudgetRepository(db)

    async def create_project(self, project_in: ProjectCreate, current_user_id: uuid.UUID) -> ProjectResponse:
        existing = await self.project_repo.get_by_code(project_in.code)
        if existing:
            raise BadRequestException(f"Project code '{project_in.code}' is already registered")

        data = project_in.model_dump()
        data["created_by"] = current_user_id
        if not data.get("manager_id"):
            data["manager_id"] = current_user_id

        project = await self.project_repo.create(data)

        # Automatically initialize baseline budget line items
        total_budget = float(project.budget) if project.budget else 10000000.0
        await self.budget_repo.create({
            "project_id": project.id,
            "category": "Foundation & Site Earthworks",
            "allocated": round(total_budget * 0.25, 2),
            "spent": 0.0,
            "committed": 0.0,
            "created_by": current_user_id,
        })
        await self.budget_repo.create({
            "project_id": project.id,
            "category": "Structural Frame & Concrete",
            "allocated": round(total_budget * 0.45, 2),
            "spent": 0.0,
            "committed": 0.0,
            "created_by": current_user_id,
        })
        await self.budget_repo.create({
            "project_id": project.id,
            "category": "MEP Services & Systems",
            "allocated": round(total_budget * 0.30, 2),
            "spent": 0.0,
            "committed": 0.0,
            "created_by": current_user_id,
        })

        return ProjectResponse.model_validate(project)

    async def get_project(self, project_id: uuid.UUID) -> ProjectResponse:
        project = await self.project_repo.get(project_id)
        if not project:
            raise NotFoundException(f"Project with ID {project_id} not found")
        return ProjectResponse.model_validate(project)

    async def list_projects(self, skip: int = 0, limit: int = 100) -> Sequence[ProjectResponse]:
        projects = await self.project_repo.get_multi(skip=skip, limit=limit)
        return [ProjectResponse.model_validate(p) for p in projects]

    async def update_project(self, project_id: uuid.UUID, project_in: ProjectUpdate) -> ProjectResponse:
        project = await self.project_repo.get(project_id)
        if not project:
            raise NotFoundException(f"Project with ID {project_id} not found")

        updated = await self.project_repo.update(project, project_in.model_dump(exclude_unset=True))
        return ProjectResponse.model_validate(updated)

    async def delete_project(self, project_id: uuid.UUID) -> bool:
        project = await self.project_repo.get(project_id)
        if not project:
            raise NotFoundException(f"Project with ID {project_id} not found")
        return await self.project_repo.remove(project_id)
