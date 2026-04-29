function isPalindrome(n) {
  if (n < 0) return false;

  let temp = n;
  let reversed = 0;

  while (temp > 0) {
    const last = temp % 10;
    reversed = reversed * 10 + last;
    temp = Math.floor(temp / 10);
  }

  return reversed === n;
}

console.log(isPalindrome(11533511));

// Alternative

let n = 121;
let temp = n.toString().split('');
const x = temp.reduce((acc, digit) => {
    return (acc + +digit);
},'').split('');
const a = x.filter((x)=> x== n);
console.log("a",a);