# List of dictionaries

student_record = [{"name":"Rahul", "roll_num":11, "marks":85},
                  {"name":"Amit", "roll_num":22, "marks":92}]

print(student_record)

for value in student_record:
    print(value)

# Append

student_record.append({"name":"Rohan", "roll_num":33, "marks":88})

# POP

student_record.pop()

print(student_record)