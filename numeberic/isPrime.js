function isPrime(n) {
    if (n < 0) {
        return "Invalid Num"
    }
    if (n <= 1) return 1;
    for(let i = 2; i <= Math.sqrt(n); i++) {
        if (i % n === 0) {
            return false;
        }
    }
    return true;
}


console.log(isPrime(14))

// better Aproach

function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i * i <= n; i++) { // i*i more faster than sqrt
    if (n % i === 0) return false;
  }

  return true;
}


// Alternative

function factorial(n) {
  if (n < 0) return null;

  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }

  return res;
}
