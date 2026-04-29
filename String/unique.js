const result = [...new Set("abcabdabecf")].join('');
console.log(result); // "abcdef"


function firstUnique(str) {
  const map = {};

  for (let ch of str) {
    map[ch] = (map[ch] || 0) + 1;
  }

  for (let ch of str) {
    if (map[ch] === 1) return ch;
  }
}

console.log(firstUnique("abcabcec")); // e
