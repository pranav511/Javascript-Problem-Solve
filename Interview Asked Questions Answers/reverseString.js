let str = "Hello World";

//1
function reverseStr(str){
    return str.split('').reverse().join('');
}
console.log(reverseStr(str));

//2
function reverseStrFn(str){
    let reverseS = '';
    for(let i= str.length-1;i>=0;i--){
        reverseS +=str[i];
    }
    return reverseS;
}
console.log(reverseStrFn(str));
