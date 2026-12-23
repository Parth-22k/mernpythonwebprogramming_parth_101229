from Pkg.maths import add as a

def function1():
    num1 = int(input("Enter first number = "))
    num2 = int(input("Enter second number = "))

    Addition = a(num1,num2)

    print(f"Addition = {Addition}")

function1()