from fastapi import APIRouter
from app.api.v1.routers import (
    auth,
    projects,
    tasks,
    budget,
    procurement,
    safety,
    documents,
    activity_logs
)

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(projects.router)
api_router.include_router(tasks.router)
api_router.include_router(budget.router)
api_router.include_router(procurement.router)
api_router.include_router(safety.router)
api_router.include_router(documents.router)
api_router.include_router(activity_logs.router)
