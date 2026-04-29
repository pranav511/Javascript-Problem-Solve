let str = "Hello World!";

function countWord(str){
    let obj = {};
    for(let ch of str){
        if(!obj[ch]){
            obj[ch] = (obj[ch] || 0) + 1;
        }
    }
    return obj;
}
console.log(countWord(str));
