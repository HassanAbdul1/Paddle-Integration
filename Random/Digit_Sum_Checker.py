inp = input("Enter the numeber you want added together: ")

result = 0
for num in inp:
    result += int(num)
if result % 2 == 0:
    print("Even Sum")
else:
    print("Odd Sum")    
