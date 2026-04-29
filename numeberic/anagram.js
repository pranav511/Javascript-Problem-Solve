function isAnagram(s1, s2) {
  if (s1.length !== s2.length) return false;

  return s1.split('').sort().join('') ===
         s2.split('').sort().join('');
}

console.log(isAnagram('listen','silent'))

//Alternative

function isAnagram(s1, s2) {
  if (s1.length !== s2.length) return false;

  const map = {};

  for (let char of s1) {
    map[char] = (map[char] || 0) + 1;
  }

  for (let char of s2) {
    if (!map[char]) return false;
    map[char]--;
  }

  return true;
}

console.log(isAnagram('listen','silent'));
