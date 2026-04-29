const arr = [1,[2,5],[3,[5,7]]];

const flatArray = arr.flat(Infinity);
console.log(flatArray);

function flatten(arr) {
  let res = [];

  for (let item of arr) {
    if (Array.isArray(item)) {
      res = res.concat(flatten(item));
    } else {
      res.push(item);
    }
  }

  return res;
}

const arr = [1, [2, 5], [3, [5, 7]]];
console.log(flatten(arr));


// Alternative

function flatten(arr) {
  return arr.reduce((acc, item) => {
    return acc.concat(
      Array.isArray(item) ? flatten(item) : item
    );
  }, []);
}
