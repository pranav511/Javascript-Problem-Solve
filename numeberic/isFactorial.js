function factorial(n) {
  if (n < 0) {
    throw new Error("Invalid number");
  }

  if (n <= 1) return 1;

  return n * factorial(n - 1);
}

console.log(factorial(5));