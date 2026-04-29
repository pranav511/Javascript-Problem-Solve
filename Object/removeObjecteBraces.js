
/* Q.36 

Input: obj = {
    a:1,
    b:{
        c:2,
        d:3,
        e: {
            f:4
        }
    }
}

Output: {a:1,b.c:2,b.d:3,b.e.f:4}

*/

obj = {
    a: 1,
    b: {
        c: 2,
        d: 3,
        e: {
            f: 4
        }
    }
}

function removeBracesObj(obj, parent = '', res = {}){

    for(let key in obj){

        let newKey = parent ? `${parent}.${key}`: key;

        if(typeof obj[key] === 'object' && obj[key] !== null){

            removeBracesObj(obj[key], newKey, res);

        }else{

            res[newKey] = obj[key];
            console.log(res[newKey]);
            
        }
        
    }
    return res;
}
console.log(removeBracesObj(obj));