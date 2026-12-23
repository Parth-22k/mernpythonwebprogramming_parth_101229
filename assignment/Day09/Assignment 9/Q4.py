n1 = int(input("Enter a num1: "))
n2 = int(input("Enter a num2: "))


def calculator(n1, n2):

    sum = n1 + n2
    sub = n1 - n2
    mul = n1 * n2

    if n2 == 0:
        print("Division not possible: Zero Division Error")
        div = "Not Possible"
    else:
        div = n1 / n2

    return sum, sub, mul, div


sum, sub, mul, div = calculator(n1, n2)

print(f"Sum is: {sum}")
print(f"Subtraction is: {sub}")
print(f"Multiplication is: {mul}")
print(f"Division is: {div}")