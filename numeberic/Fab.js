function fibonacci1(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  let f = 0,
    s = 1;
  const res = [f, s];

  for (let i = 2; i < n; i++) {
    const temp = f + s;
    res.push(temp);
    f = s;
    s = temp;
  }

  return res;
}

console.log(fibonacci1(5));
console.log(fibonacci2(5));

//Alternative

function fibonacci2(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const res = [0, 1];

  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }

  return res;
}

