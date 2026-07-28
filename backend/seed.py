import asyncio
import sys
import os

# Ensure backend root is in python path
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import engine, AsyncSessionLocal
from app.database.base import Base
from app.models import (
    User, UserRole,
    Project, ProjectStatus,
    Task, TaskPriority, TaskStatus,
    BudgetItem,
    ProcurementItem, ProcurementStatus,
    SafetyReport, IncidentSeverity, IncidentStatus,
    Document, DocumentCategory,
    ActivityLog
)
from app.core.security import get_password_hash
from datetime import date, datetime, timezone

async def seed_database():
    print("Connecting to database and creating tables...")
    async with engine.begin() as conn:
        # Create tables
        await conn.run_sync(Base.metadata.create_all)
    print("Tables created successfully.")

    async with AsyncSessionLocal() as session:
        # Check if already seeded
        from sqlalchemy import select
        existing_user = await session.execute(select(User).limit(1))
        if existing_user.scalars().first():
            print("Database already contains data. Skipping initial seeding.")
            return

        print("Seeding initial enterprise dataset...")

        # 1. Create Default Users
        admin_user = User(
            email="m.vance@buildops.ai",
            hashed_password=get_password_hash("password123"),
            full_name="Marcus Vance",
            role=UserRole.ADMIN,
            department="Executive Management"
        )
        engineer_user = User(
            email="elena.rostova@buildops.ai",
            hashed_password=get_password_hash("password123"),
            full_name="Elena Rostova",
            role=UserRole.PROJECT_MANAGER,
            department="Civil Engineering"
        )
        session.add_all([admin_user, engineer_user])
        await session.flush()

        # 2. Create Initial Projects
        proj1 = Project(
            name="Apex Tower Phase II",
            code="PRJ-2026-001",
            location="Austin, TX",
            start_date=date(2025, 9, 1),
            target_end_date=date(2027, 3, 15),
            budget=45000000.0,
            spent=28400000.0,
            progress=63,
            status=ProjectStatus.ON_TRACK,
            active_workforce=142,
            manager_id=admin_user.id,
            created_by=admin_user.id
        )
        proj2 = Project(
            name="Metropolitan Transit Hub",
            code="PRJ-2026-002",
            location="Chicago, IL",
            start_date=date(2025, 4, 10),
            target_end_date=date(2026, 11, 30),
            budget=82000000.0,
            spent=61500000.0,
            progress=75,
            status=ProjectStatus.AT_RISK,
            active_workforce=210,
            manager_id=engineer_user.id,
            created_by=admin_user.id
        )
        proj3 = Project(
            name="Green Energy Solar Plant",
            code="PRJ-2026-003",
            location="Phoenix, AZ",
            start_date=date(2026, 1, 15),
            target_end_date=date(2026, 12, 20),
            budget=24000000.0,
            spent=9800000.0,
            progress=41,
            status=ProjectStatus.ON_TRACK,
            active_workforce=85,
            manager_id=admin_user.id,
            created_by=admin_user.id
        )
        session.add_all([proj1, proj2, proj3])
        await session.flush()

        # 3. Create Tasks
        task1 = Task(
            project_id=proj1.id,
            title="Pour Concrete Core - Floors 22-25",
            description="Pour structural high-strength concrete for central elevator shaft",
            due_date=date(2026, 8, 5),
            priority=TaskPriority.CRITICAL,
            status=TaskStatus.IN_PROGRESS,
            category="Structural",
            assignee_id=admin_user.id,
            created_by=admin_user.id
        )
        task2 = Task(
            project_id=proj2.id,
            title="HVAC Duct Installation Inspection",
            description="Inspect mechanical duct fittings on level 3 main terminal concourse",
            due_date=date(2026, 7, 30),
            priority=TaskPriority.HIGH,
            status=TaskStatus.TO_DO,
            category="MEP",
            assignee_id=engineer_user.id,
            created_by=admin_user.id
        )
        session.add_all([task1, task2])

        # 4. Create Budget Items
        b1 = BudgetItem(project_id=proj1.id, category="Foundation & Earthworks", allocated=8500000.0, spent=8400000.0, committed=100000.0, created_by=admin_user.id)
        b2 = BudgetItem(project_id=proj1.id, category="Structural Concrete & Steel", allocated=18000000.0, spent=12200000.0, committed=4500000.0, created_by=admin_user.id)
        session.add_all([b1, b2])

        # 5. Create Safety Reports
        s1 = SafetyReport(
            project_id=proj2.id,
            title="Unsecured Scaffold Board at Level 4",
            description="Toe-board missing near east elevation perimeter scaffold",
            severity=IncidentSeverity.NEAR_MISS,
            status=IncidentStatus.RESOLVED,
            inspection_date=date(2026, 7, 22),
            inspector_id=admin_user.id,
            created_by=admin_user.id
        )
        session.add_all([s1])

        # 6. Create Documents
        d1 = Document(
            project_id=proj1.id,
            title="Apex_Tower_Structural_Drawing_Rev4.pdf",
            category=DocumentCategory.BLUEPRINT,
            file_path="storage/documents/Apex_Tower_Structural_Drawing_Rev4.pdf",
            file_size="14.2 MB",
            version="v4.2",
            author_name="Marcus Vance",
            created_by=admin_user.id
        )
        session.add_all([d1])

        await session.commit()
        print("Database successfully seeded with enterprise construction records!")

if __name__ == "__main__":
    asyncio.run(seed_database())
