import asyncio

from app.core.db import AsyncSessionLocal
from app.db.seeds import seed_questions


async def main() -> None:
    async with AsyncSessionLocal() as session:
        await seed_questions(session)


if __name__ == "__main__":
    asyncio.run(main())
