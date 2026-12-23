student = ("Parth", 101, 12, 85)

print("Name:", student[0])
print("Roll Number:", student[1])
print("Standard:", student[2])
print("Marks:", student[3])

try:
    student[3] = 90
except TypeError as e:
    print("Error:", e)