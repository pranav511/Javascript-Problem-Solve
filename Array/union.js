const arr1 = [1,2,4,5,2,45,5];
const arr2 = [1,2,45,5];

const union = [...new Set([...arr1, ...arr2])];
console.log(union);

