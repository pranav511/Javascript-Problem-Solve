let str = "hey my name is nanda my sister is sunnanda";

function countLonestWord(str) {
    let words = str.split(' ');

    let smallestWord = '';

    for (let word of words) {
        if(word.length > smallestWord.length){
            smallestWord = word;
        }
    }
    return smallestWord;
}