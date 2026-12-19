# Question 1

list= [2, 3, 6]
result = 1
for item in list:   #Write a Python program that multiplies all the items in a list.
    result *= item

print(result)

# Question 2

list = [(2, 5), (1, 2), (4, 4), (2, 3), (2, 1)] #Write a Python program to get a list, sorted in increasing order by the last element in each tuple, from a given list of non-empty tuples.
list.sort(key=lambda x: x[-1])
print(list)

# Question 3

d1 = {'a': 100, 'b': 200, 'c':300}

d2 = {'a': 300, 'b': 200, 'd':400}

d3 = {}

for (k,v), (k2,v2) in zip(d1.items(), d2.items()):  #Write a Python program that combines two dictionaries by adding values for common keys.
    if k == k2:
        d3[k] =  v + v2
    else:
        d3[k2] = v2, d3[k] = v

print(d3)

# Question 4

n = 8, dn = {}
for i in range(1,n+1):  #write a program to generate a dictionary that contains (i, i*i)
    dn[i] = i*i
print(dn)

# Question 5

list= [('item1', '12.20'), ('item2', '15.10'), ('item3', '24.5')] #Write a program to sort a tuple by its float element.
list.sort(key=lambda x: float(x[1]),reverse=True)
print(list)

# Question 6

numSet = set()  #Write a Python program to create a set.

for n in range(10):    
  numSet.add(n)
print(numSet)


for i in numSet:    # Write a Python program to iteration over sets
    print(i**i)

numSet.add(10)      # add members in a set
print(numSet)

numSet.discard(0)   #emove items from a given set.
print(numSet)