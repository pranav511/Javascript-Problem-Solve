let a = 10;
let b = 15;

[a, b] = [b, a];
console.log(a, b);


function swap(a, b) {
    let temp = b;
    b = a;
    a = temp;

    console.log(a,b);
    
} 
swap(a, b);

function swap1(a, b) {
    b = a + b;
    a = b - a;
    b = b - a;

    console.log(a,b);
} 
swap1(a, b);



