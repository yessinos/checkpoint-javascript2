function reverseString(str) {
  return str.split("").reverse().join("");
}


function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}



function findMax(arr) {
  return Math.max(...arr);
}



function findMin(arr) {
  return Math.min(...arr);
}


function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}



function filterArray(arr, conditionFunc) {
  return arr.filter(conditionFunc);
}



function factorial(n) {
  if (n < 0) return null; 
 
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}


function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}


function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}







