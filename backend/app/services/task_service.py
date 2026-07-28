import uuid
from typing import Sequence
from sqlalchemy.ext.asyncio import AsyncSession
from app.repositories.task_repository import TaskRepository
from app.schemas.task import TaskCreate, TaskUpdate, TaskResponse
from app.core.exceptions import NotFoundException

class TaskService:
    def __init__(self, db: AsyncSession):
        self.task_repo = TaskRepository(db)

    async def create_task(self, task_in: TaskCreate, current_user_id: uuid.UUID) -> TaskResponse:
        data = task_in.model_dump()
        data["created_by"] = current_user_id
        task = await self.task_repo.create(data)
        # Reload with project relationship eager loaded
        loaded_task = await self.task_repo.get_by_id(task.id)
        return TaskResponse.model_validate(loaded_task or task)

    async def get_task(self, task_id: uuid.UUID) -> TaskResponse:
        task = await self.task_repo.get_by_id(task_id)
        if not task:
            raise NotFoundException(f"Task with ID {task_id} not found")
        return TaskResponse.model_validate(task)

    async def list_tasks(self, project_id: uuid.UUID | None = None, skip: int = 0, limit: int = 100) -> Sequence[TaskResponse]:
        if project_id:
            tasks = await self.task_repo.get_by_project(project_id)
        else:
            tasks = await self.task_repo.get_all(skip=skip, limit=limit)
        return [TaskResponse.model_validate(t) for t in tasks]

    async def update_task(self, task_id: uuid.UUID, task_in: TaskUpdate) -> TaskResponse:
        task = await self.task_repo.get(task_id)
        if not task:
            raise NotFoundException(f"Task with ID {task_id} not found")
        await self.task_repo.update(task, task_in.model_dump(exclude_unset=True))
        loaded_task = await self.task_repo.get_by_id(task_id)
        return TaskResponse.model_validate(loaded_task or task)

    async def delete_task(self, task_id: uuid.UUID) -> bool:
        task = await self.task_repo.get(task_id)
        if not task:
            raise NotFoundException(f"Task with ID {task_id} not found")
        return await self.task_repo.remove(task_id)
