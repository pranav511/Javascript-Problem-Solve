// Q1: Fabonacci Series

// ANS:-

function fab(n){
    let first = 0; second = 1; arr = [first,second];
    for(let i = 2; i<n; i++){
        let c = first + second;
        arr.push(c);
        first = second;
        second = c;
    }
    return arr;
}
// console.log(fab(10));


//----------------------------------------------------------------------------
// Q.2 Armstrong string

function armstong(n){
    temp = n.toString();
    return temp == temp.split('').reverse().join('');
}

// console.log(armstong(1244311));

//Alternate:- Armstrong

function arm(n){
    temp = n;
    let rev = 0;
    while(temp >0){
        let lastDigit = temp % 10;
        rev = rev * 10 + lastDigit;
        temp = Math.floor(temp/10);
    }
    return n == rev;
}

// console.log(arm(124122121));


//----------------------------------------------------------------------------
// Q.3 Palindrome

// Ans:- 

function palindrome(n){
    temp = n;
    let sum = 0;
    while(temp > 0){
        let lastDigit = temp % 10;
        sum += Math.pow(lastDigit,3);
        temp = Math.floor(temp/10);
    }
    return n === sum;
}

// console.log(palindrome(1531))


//----------------------------------------------------------------------------
// Q.4 Anagram

function anagram(val1, val2){
    let valX = val1.split('').sort().join('');
    let valY = val2.split('').sort().join('');
    if(val1.length == val2.length){
        return valX == valY;
    }
    return false;
}

// console.log(anagram('abc', 'cbs'));


//----------------------------------------------------------------------------
// Q.5 Swap First and Last

let a = 10;
let b = 20;

function swap(){
    b = a + b;//30
    a = b - a;//20
    b = b - a;
    return "a: "+a +" - "+ "b: " + b;
}
// console.log(swap());


//-------------------------------------------------------------
// Q.6 Factorial 

function fact(n){
    if(n < 0) return "Please enter +ve value"
    if(n == 0 || n == 1) return 1;
    
    return n * fact(n-1);
}
console.log(fact(-10));


//Alternative Factorial

function fact1(n){
    if(n < 0) return "Please enter +ve value"
    let res = 1;
    for(let i = 1; i<= n; i++){
        res *=i;
    }
    return res;
}
// console.log(fact1(15));


//---------------------------------------------------------
// Q.7 Check var let in setTimeout loop

for (let i = 0; i < 5; i++) {
    setTimeout(()=>{
        // console.log(i);  
    })
    
}

//Alternative option
for (var i = 0; i <= 5; i++) {
    setTimeout(()=>{
        // console.log(i);  
    })
    
}


//------------------------------------------------------
// Q.8 Check braces [{()}] then true
let str = "[{()}]";

function checkBraces(str){
    const obj = {
        "[": "]",
        "(": ")",
        "{": "}"
    }
    const stack = [];
    for(let ch of str){
        if(obj[ch]){
            stack.push(ch);
        }else{
            let last = stack.pop();
            if( ch !== obj[last]){
                return false;
            }
        }
    }
    return stack.length === 0;
}

console.log(checkBraces(str))


//------------------------------------------------------------------
/* Q.9 
      const obj = {
    a:1,
    b:{
        c:2,
        d:3
    }
} 

 Ans:- { a: 1, 'b.c': 2, 'b.d': 3 }
 
*/  

const obj = {
    a:1,
    b:{
        c:2,
        d:3
    }
}
function flatten(obj,parent='',res={}){
    for(let key in obj){
        let newKey = parent ? `${parent}.${key}`: key;
        
        if(typeof obj[key] === 'object' && obj[key] !== null){
            flatten(obj[key],newKey,res);
        }else{
            res[newKey] = obj[key];
        }
    }
    return res;
}

console.log(flatten(obj));