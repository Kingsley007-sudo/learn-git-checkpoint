import random

print("Welcome to the Guess the randNumber game!")
print("I'm thinking of a randNumber between 1 and 100. Can you guess what it is?")

randNum = random.randint(1,101)

print(randNum)

while True:

  guessrandNum = int(input('Enter a guess: '))

  if(guessrandNum not in range(1,101)):
    print("You can only guess between 1 and 100!")
  elif(guessrandNum > randNum):
    print("Your guess is too high.")
  elif (guessrandNum < randNum):
    print("Your guess is too low.")
  else:
    print("Your guess is correct!")
    break