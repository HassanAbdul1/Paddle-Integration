inp = input("Type the word you want to check: ")

reversed_word = ""
copy = inp

while copy != "":
    last_letter = copy[-1]
    reversed_word += last_letter
    copy = copy[:-1]
    
if inp == reversed_word:
    print("Yes, it's a palindrome!")
else:
    print("Nope, not a palindrome.")
