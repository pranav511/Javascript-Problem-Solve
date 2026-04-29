function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const res = [0, 1];

  for (let i = 2; i < n; i++) {
    res.push(res[i - 1] + res[i - 2]);
  }

  return res;
}
// console.log(fibonacci(10))

//----------------------------------------------

function arm(n) {
    let temp = n, sum = 0;
    let length = n.toString().length;
    while(temp > 0) {
        let last = temp % 10;
        sum += Math.pow(last, length);
        temp = Math.floor(temp / 10);
    }
    return sum === n;
}
// console.log(arm(153));

// ------------------------------------


function pal(n) {
    let temp = n, sum = 0;
    while(temp > 0) {
        let last = temp % 10;
        sum =  sum * 10 + last;
        temp = Math.floor(temp / 10);
    }
    return sum === n;
}
// console.log(pal(11533511));


//-----

function isPrime(n) {
    if (n < 0) {
        return "Invalid Num"
    }
    if (n <= 1) return 1;
    for(let i = 2; i <= Math.sqrt(n); i++) {
        if (i % n === 0) {
            return false;
        }
    }
    return true;
}


// console.log(isPrime(14))

// ---------------------------------


function fact(n) {
    if (n < 0) {
        return "Invalid Num"
    }
    
    if (n === 0) return 1;
    
    return n * fact(n-1);
}
// console.log(fact(5));

// --------------------------------------------


for (var i = 0; i < 5; i++) {
    setTimeout(() => {
        // console.log(i);
    })
}

// -------------------------------------------



let num = 1010010;

const split = num.toString().split('').map( (x) => {
   return (x === "1")? "0" : "1";
}).join('')

// console.log(split);

// ------------------------


function countCharacter(str) {
    const res = {};
    for (let ch of str) {
            res[ch] = (res[ch] || 0) + 1;
        
    }
    return res;
}

// console.log(countCharacter("Hello World!"))

//------------------------------------------------------



const arr1 = [1, 2, 3, 2, 3, 5, 6];
const arr2 = [6, 7, 8, 5, 10];

function mergeSort(arr1, arr2) {
  const merged = [...arr1, ...arr2];
  return [...new Set(merged)].sort((a, b) => a - b);
}

// console.log(mergeSort(arr1, arr2));

// ---------------------------------------------------------------


let str1 = "Hi John Doe, How are you!";

function reverse(str) {
    let temp = str1.split(' ');
    res = [];
    for (let i = temp.length-1; i >= 0; i--) {
        res.push(temp[i]);
    }
    return res.join(' ');
}
// console.log(reverse(str));

// -------------------------------------------------------------



    let str = "[{()}]";
    
    function checkBraces(str){
        const obj = {
            "[": "]",
            "{": "}",
            "(": ")"
        }
        const res = []
        for (let ch of str){
            if (obj[ch]) {
                res.push(ch);
            }else {
                let last = res.pop();
                if (ch !== obj[last]) {
                    return false;
                }
            }
        }
        return res.length === 0;
    }
    
    // console.log(checkBraces(str));

// -----------------------------------



let vowels = "aeiou";
function countVowels(str){
    let count = 0;
    
    for (let ch of str) {
        if (vowels.includes(ch)) {
            count++;
        }
    }
    return count;
}
// console.log(countVowels("Hello"))

// -------------------------------------

function firstUpper(str) {
  let words = str.split(' ');
  let result = [];

  for (let word of words) {
    result.push(word[0].toUpperCase() + word.slice(1));
  }

  return result.join(' ');
}
// console.log(firstUpper("hello world my name is jhan"))

// --------------------------------------------------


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





