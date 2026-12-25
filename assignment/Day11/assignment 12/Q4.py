import time
from fastapi import FastAPI

app = FastAPI()


@app.get("/courses/sync")
def get_courses():

    print("Request started")

    time.sleep(3)

    print("Request completed")

    return {
        "courses": ["Python", "ReactJS", "MySQL"]
    }