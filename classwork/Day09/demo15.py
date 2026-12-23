# List of list

l1 = [[10,20,30],[40,50,60],[70,80,90]]

print(l1)

print(l1[0][0])

print(l1[0][1])

print(l1[2][1])

# Traverse

for value in l1:
    print(value)

l1.append(100)

l1.append([110,120,130])

# Pop

l1.pop()

# remove

l1.remove([10,20,30])

print(l1)