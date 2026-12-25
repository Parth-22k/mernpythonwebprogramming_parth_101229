
from fastapi import FastAPI
app=FastAPI()

courses=[
    {"ID":1,"Name":"Python","Duration":"1 Month"},
    {"ID":2,"Name":"ReactJS","Duration":"1 Month"},
    {"ID":3,"Name":"MySQL","Duration":"15 Days"},
    {"ID":4,"Name":"FastAPI","Duration":"1 Month"},
    {"ID":5,"Name":"MERN Stack","Duration":"3 Months"}

]


faculty=[
    {"Faculty ID":1,"Name":"Amit","Subject":"Python"},
    {"Faculty ID":2,"Name":"Rahul","Subject":"ReactJS"},
    {"Faculty ID":3,"Name":"Sneha","Subject":"MySQL"}

]

schedules=[
    {"Schedule ID":1,"Course":"Python","Time":"09:00 AM"},
    {"Schedule ID":2,"Course":"ReactJS","Time":"11:00 AM"},
    {"Schedule ID":3,"Course":"MySQL","Time":"02:00 PM"}

]


@app.get("/")
def get_msg():
    return {"Message": "Welcome to sunbeam Course Management System"}

@app.get("/courses")
def get_courses():
    return courses

@app.get("/faculty")
def get_faculty():
    return faculty

@app.get("/schedules")
def get_schedules():
    return schedules
