const arr = [1,2,2,3,5,6,3,8];

//1
const duplicateArray = [...new Set(arr)];
console.log(duplicateArray);

//2
const uniqueArr1 = arr.filter((item, index) => arr.indexOf(item) === index);
console.log(uniqueArr1);

//3
const uniqueArr2 = arr.reduce((curr,acc)=>{
    if(!curr.includes(acc)) curr.push(acc);
    return curr;
},[])
console.log(uniqueArr2);
