function armstrong(n) {
  let temp = n;
  let sum = 0;
  const length = n.toString().length;

  while (temp > 0) {
    const last = temp % 10;
    sum += Math.pow(last, length);
    temp = Math.floor(temp / 10);
  }

  return sum === n;
}

console.log(armstrong(153)); // true


// Alternative

function armstrong(n) {
  const digits = n.toString().split('');
  const power = digits.length;

  const sum = digits.reduce(
    (acc, digit) => acc + Math.pow(Number(digit), power),
    0
  );

  return sum === n;
}


// Alternative 

function armstrong(n) {
  let temp = n;
  let count = 0;

  // loop 1: count digits
  while (temp > 0) {
    count++;
    temp = Math.floor(temp / 10);
  }

  temp = n;
  let sum = 0;

  // loop 2: calculate sum
  while (temp > 0) {
    const digit = temp % 10;
    sum += digit ** count; // faster than Math.pow
    temp = Math.floor(temp / 10);
  }

  return sum === n;
}
