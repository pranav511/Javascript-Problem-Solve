// Q.35

a = 8 ,b = 12;

function gcd(a,b){
    while(b !== 0){
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

console.log(gcd(a,b))

function lcm(a,b){
    return (a*b) / gcd(a,b);
}

console.log(lcm(a,b));