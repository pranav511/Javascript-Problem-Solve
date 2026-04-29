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
console.log(countVowels("Hello"))


// Alternative

let str = "my name is don";

function firstUpper(str) {
  return str
    .split(' ')
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(firstUpper(str));
