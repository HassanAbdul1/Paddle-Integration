inp = int(input("Enter a number to go up to: "))

for num in range(1, inp + 1):
    result = ""
    if num % 3 == 0:
        result += "Fizz"
    if num % 5 == 0:
        result += "Buzz"
    if num % 7 == 0:
        result += "Pop"
    if result == "":
        print(num)
    else:
        print(result)
        
        