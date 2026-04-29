
let str = "Hellow rolses ssaasa";

function countSpecificLetter(str) {
    let letter = 's';
    let count = 0;

    for (let ch of str) {
        if (ch === letter) {
            count++;
        }
    }
    
    return count;
}
console.log(countSpecificLetter(str))