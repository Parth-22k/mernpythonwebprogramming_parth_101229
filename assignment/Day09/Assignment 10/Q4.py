student = {
    "Name": "Parth",
    "Roll Number": 101,
    "Standard": 12,
    "Marks": 85
}

for key, value in student.items():
    print(key, ":", value)

student["Marks"] = 95

student["City"] = "Pune"

print("Updated Dictionary:", student)