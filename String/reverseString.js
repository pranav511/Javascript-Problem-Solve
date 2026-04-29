let str = "Hello World!";

function rev(str){
    return str.split('').reverse().join('');
}
// console.log(rev(str));

function revStr(str){
    let rev = '';
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i];
    }
    return rev;
}
console.log(revStr(str));

function reverseArray(arr) {
  let l = 0, r = arr.length - 1;

  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++;
    r--;
  }

  return arr;
}
