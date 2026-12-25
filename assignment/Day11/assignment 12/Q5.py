import asyncio
from fastapi import FastAPI

app = FastAPI()


@app.get("/courses/async")
async def get_courses():

    print("Request started")

    await asyncio.sleep(3)

    print("Request completed")

    return {
        "courses": ["Python", "ReactJS", "MySQL"]
    }