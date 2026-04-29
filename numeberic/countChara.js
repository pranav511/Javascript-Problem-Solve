function countCharacter(str) {
  const res = {};

  for (let ch of str) {
    if (ch !== ' ') {
    res[ch] = (res[ch] || 0) + 1; // ?? safest
  }
}

  return res;
}

console.log(countCharacter("Hello World!"));
