const result = 1011100
  .toString()
  .split('')
  .map(x => (x === "1" ? "0" : "1"))
  .join('');

console.log(result);
