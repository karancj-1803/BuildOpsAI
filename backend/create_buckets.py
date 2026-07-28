import asyncio
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy import text
from app.core.config import settings

async def main():
    print("Applying RLS policies on Supabase storage.objects...")
    engine = create_async_engine(settings.DATABASE_URL)
    async with engine.begin() as conn:
        statements = [
            "DROP POLICY IF EXISTS \"Anon storage object insert\" ON storage.objects;",
            "CREATE POLICY \"Anon storage object insert\" ON storage.objects FOR INSERT TO anon WITH CHECK (true);",
            "DROP POLICY IF EXISTS \"Anon storage object select\" ON storage.objects;",
            "CREATE POLICY \"Anon storage object select\" ON storage.objects FOR SELECT TO anon USING (true);",
            "DROP POLICY IF EXISTS \"Anon storage object update\" ON storage.objects;",
            "CREATE POLICY \"Anon storage object update\" ON storage.objects FOR UPDATE TO anon USING (true);",
            "DROP POLICY IF EXISTS \"Authenticated storage object insert\" ON storage.objects;",
            "CREATE POLICY \"Authenticated storage object insert\" ON storage.objects FOR INSERT TO authenticated WITH CHECK (true);",
            "DROP POLICY IF EXISTS \"Authenticated storage object select\" ON storage.objects;",
            "CREATE POLICY \"Authenticated storage object select\" ON storage.objects FOR SELECT TO authenticated USING (true);",
        ]
        
        for stmt in statements:
            try:
                await conn.execute(text(stmt))
                print(f"Executed: {stmt[:40]}...")
            except Exception as e:
                print(f"Error executing {stmt[:30]}: {e}")
                
    await engine.dispose()

if __name__ == "__main__":
    asyncio.run(main())
