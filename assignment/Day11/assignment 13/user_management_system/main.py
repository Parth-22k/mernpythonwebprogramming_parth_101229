
from fastapi import FastAPI
from pydantic import BaseModel
from database import get_connection

app = FastAPI()


# Pydantic Model
class User(BaseModel):
    name: str
    email: str
    role: str


# Q4: Retrieve All Users
@app.get("/users")
def get_users():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM users")

    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result


# Q5: Retrieve ADMIN Users
@app.get("/admins")
def get_admins():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM users WHERE role = 'ADMIN'")

    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result


# Retrieve STAFF Users
@app.get("/staff")
def get_staff():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM users WHERE role = 'STAFF'")

    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result


# Retrieve STUDENT Users
@app.get("/students")
def get_students():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT * FROM users WHERE role = 'STUDENT'")

    result = cursor.fetchall()

    cursor.close()
    connection.close()

    return result
