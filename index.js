let counter = 0;

function incrementAndCall() {
  counter++;
  incrementAndCall(); 
}
try {
  incrementAndCall();
} catch (error) {
  console.log("Stack overflow reached!");
  console.log("Maximum call stack size:", counter);
  console.error(error);
}
// 1. The Trampoline Helper
const trampoline = (f, ...args) => {
  let result = f(...args);
  while (typeof result === "function") {
    result = result();
  }
  return result;
};

// 2. The Trampolined Recursive Function
// Instead of calling itself directly, it returns an anonymous function.
function flattenThunk(arr, result = []) {
  if (arr.length === 0) return result;
  
  const head = arr[0];
  const tail = arr.slice(1);
  
  if (Array.isArray(head)) {
    // If head is an array, we spread it into the front of the tail to flatten it
    return () => flattenThunk([...head, ...tail], result);
  } else {
    result.push(head);
    return () => flattenThunk(tail, result);
  }
}

// 3. Execution
const trampolinedFlatten = (arr) => trampoline(flattenThunk, arr);

const deeplyNested = [1, [2, [3, [4, 5]]]];
console.log(trampolinedFlatten(deeplyNested)); // Output: [1, 2, 3, 4, 5]
const container = document.getElementById('primes-container');

// Helper function to check if a number is prime
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Deferred execution recursive function
function renderPrimesDeferred(n, current = 2) {
  if (current > n) {
    setTimeout(() => alert("Calculation is finished!"), 0);
    return;
  }

  if (isPrime(current)) {
    container.innerHTML += current + ", ";
  }

  setTimeout(() => renderPrimesDeferred(n, current + 1), 0);
} // <--- Make sure this closing brace exists!

renderPrimesDeferred(10000);