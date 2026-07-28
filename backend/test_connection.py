import asyncio
import httpx

async def test_backend_and_supabase():
    base_url = "http://localhost:8000"
    print("Testing connection to FastAPI Backend at http://localhost:8000 ...")

    async with httpx.AsyncClient(base_url=base_url, timeout=10.0) as client:
        # 1. Health check
        try:
            r = await client.get("/health")
            print(f"[OK] Health Check Status: {r.status_code} - Response: {r.json()}")
        except Exception as e:
            print(f"[ERROR] Could not connect to FastAPI server on port 8000: {e}")
            return

        # 2. Login as Marcus Vance
        print("\nTesting Authentication Endpoint (/api/v1/auth/login)...")
        login_res = await client.post(
            "/api/v1/auth/login",
            data={"username": "m.vance@buildops.ai", "password": "password123"},
            headers={"Content-Type": "application/x-www-form-urlencoded"}
        )
        print(f"[OK] Login Status Code: {login_res.status_code}")
        if login_res.status_code == 200:
            data = login_res.json()
            token = data["access_token"]
            user_name = data["user"]["full_name"]
            print(f"[OK] Login Successful! Authenticated User: '{user_name}'")
            print(f"[OK] JWT Access Token Issued: {token[:25]}...")

            # 3. Query Projects from Supabase via FastAPI
            print("\nTesting Projects Endpoint (/api/v1/projects) with Bearer Token...")
            projects_res = await client.get(
                "/api/v1/projects",
                headers={"Authorization": f"Bearer {token}"}
            )
            print(f"[OK] Projects Status Code: {projects_res.status_code}")
            if projects_res.status_code == 200:
                projects = projects_res.json()
                print(f"[OK] Successfully retrieved {len(projects)} projects from Supabase PostgreSQL:")
                for p in projects:
                    print(f"   * [{p['code']}] {p['name']} - Budget: ${float(p['budget']):,.2f} ({p['status']})")
        else:
            print(f"[ERROR] Login Failed: {login_res.text}")

if __name__ == "__main__":
    asyncio.run(test_backend_and_supabase())
