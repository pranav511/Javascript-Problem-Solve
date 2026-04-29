// 101101 -- 010010

//without using if and switch

let str = '101101'

const flipped = str
  .split("")
  .map(bit => bit ^ 1) // XOR with 1 flips the bit
  .join("");

console.log(flipped); // 👉 "010010"



// const str = "101101";
const flipped1 = str
  .replace(/1/g, 'x')
  .replace(/0/g, '1')
  .replace(/x/g, '0');

console.log(flipped1);

const flipped2 = str.split("").map(b => b === "1" ? "0" : "1").join("");
console.log(flipped2);



