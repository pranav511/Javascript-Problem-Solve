const arr1 = [1,2,4,5,2,45,5];
const arr2 = [1,2,45,5];

let intersection = arr1.filter(x => arr2.includes(x));
console.log(intersection);

