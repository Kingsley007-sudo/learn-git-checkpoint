//***************** String Manipulation Functions *****************
// Reverse a String

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("hello"))

// Count Characters

function CharactersCounter(str) {
    return str.split("").length;
}

console.log(CharactersCounter("dhfhfjfddk"))

// Capitalize Words

function capitalizeWords(sentence) {
  const words = sentence.toLowerCase().split(' ');
  const capitalized = [];

  for (const word of words) {
    if (word.length > 0) {
      capitalized.push(word[0].toUpperCase() + word.slice(1));
    } else {
      capitalized.push(''); // Preserves extra spaces
    }
  }

  return capitalized.join(' ');
}

console.log(capitalizeWords("hEllo, mY Name isT"));


// Array Functions

function getMax(arr) {
  return Math.max(...arr);
}

function getMin(arr) {
  return Math.min(...arr);
}

console.log(getMax([1, 2, 3]));
console.log(getMin([1, 2, 3]));

// Sum of Array:

function getSum(arr) {
    return arr.reduce((total, current) => total + current, 0);
}

console.log(getSum([1, 2, 3]));


//Filter Array

function getFilter(arr,n){

    return arr.filter(num => num > n);

}

console.log(getFilter([7,2,5,30,50,10], 10));

// Mathematical Functions

function factorial(n) {
  if (n < 0) return undefined; // 
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(3))

// Prime Number Check

function isPrime(num) {
  // 1 and anything smaller are not prime
  if (num <= 1) return false;

  // Check every number from 2 up to num - 1
  for (let i = 2; i < num; i++) {
    // If num divides evenly with no remainder, it's not prime
    if (num % i === 0) {
      return false;
    }
  }

  // If no number divided it evenly, it's prime!
  return true;
}

console.log(isPrime(7)); 

// Fibonacci Sequence

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return;

  const sequence =[0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

console.log(fibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
