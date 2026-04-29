// //reverse a string

// function reverseString(str){
//     return str.split('').reverse().join('');
// }

// console.log(reverseString("hello"))//olleh


// function reverseNumber(num){
//     let str = num.toString();
//     let reverse = '';
//     for(let i =str.length-1;i>=0;i--){
//         reverse +=str[i];
//     }
//     return reverse;
// }
// console.log(reverseNumber(12345))//54321


// function isPalindrome(str){
//     return str === str.split('').reverse().join('');
// }

// // console.log(isPalindrome("madam"));//true
// // console.log(isPalindrome("madan"));//false

// function isPalindromes(str){
//     let isPalindrome = false
//     for(let i =0 ;i <str.length;i++){
//         if(str[i] === str[str.length-1]-i){
//            return isPalindrome=false; 
//         }
//     }
//     return isPalindrome = true;
// }

// console.log(isPalindromes("madam"));

// const os = require('os');
// let totalCPUs = os.cpus().length;
// console.log(totalCPUs);


const cluster = require('cluster');
const http = require('http');
const os = require('os');

if (cluster.isMaster) {
    const numCPUs = os.cpus().length;
    console.log(`Master running on ${process.pid}`);

    for (let i = 0; i < numCPUs; i++) cluster.fork();

    cluster.on('exit', (worker) => {
        console.log(`Worker ${worker.process.pid} died, creating new worker`);
        cluster.fork();
    });

} else {
    http.createServer((req, res) => {
        res.end(`Handled by Worker ${process.pid}`);
    }).listen(3000);

    console.log(`Worker running on ${process.pid}`);
}



let str = "1ssd2mmk33kj256";
console.log(str)//1+2+33+256=272

function ignoreCharacter(str){
    let sum = 0;
    let num = "";
    for(let ch of str){
        if(ch >= "0" && ch <= "9"){
            num +=ch;
        }
        else{
            if(num.length>0){
                sum += Number(num);
                num = "";
            }
        }
    }
    if(num.length>0){
        sum += Number(num);
    }
    return sum;
}

console.log(ignoreCharacter(str));