function reverse(str) {
  const words = str.split(' ');
  const reversed = [];

  for (let i = words.length - 1; i >= 0; i--) {
    reversed.push(words[i]);
  }

  return reversed.join(' ');
}

// Alternative

function reverse(str) {
  return str.split(' ').reverse().join(' ');
}

