function checkBraces(str) {
  const map = {
    "[": "]",
    "{": "}",
    "(": ")"
  };

  const stack = [];

  for (let ch of str) {
    // opening bracket
    if (map[ch]) {
      stack.push(ch);
    } else {
      // closing bracket
      const last = stack.pop();
      if (map[last] !== ch) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(checkBraces("[{()}]")); // false
