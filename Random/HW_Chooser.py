import random

classes = ["Calc 2", "Bio Lecture", "Bio Lab", "Orientalism", "Trasfer Semester", "CSCI 1913", "Linear Algebra"]
# A function that randomly chooses a class from my list of classes I'm currently taking 
# So it chooses what classes hw I complete randomly so I don't procrastinate on it
def hw_chooser(classes):
    class_chooser = random.choice(classes)
    print(class_chooser)

hw_chooser(classes)

