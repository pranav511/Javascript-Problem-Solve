const arr = [1, 2, 3, 5, 6];

function findMissingNum(arr) {
    const n = arr.length + 1; // kyuki 1 number missing hai

    const expectedSum = (n * (n + 1)) / 2;

    let actualSum = 0;
    for (let num of arr) {
        actualSum += num;
    }

    return expectedSum - actualSum;
}

console.log(findMissingNum(arr)); // 4 ✅
