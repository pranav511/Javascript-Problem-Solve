                    //Q1. Reverse a number array  [12,2,3,21,44,21] ---> 

            let arr = [12,2,3,21,44,21];
            let reverseArray = arr.reverse();
            console.log(reverseArray);
            
                    //Q2. Reverse a string array
            
            let arrStr = ["apple","cherry","mango","banana"];
            let reverseStrArray = arrStr.reverse();
            console.log(reverseStrArray);

            
                    //Q3. find max number among array;
            
            let arrNum = [162,2,3,21,44,21];
            let max = -Infinity;
            
            for(let arr of arrNum){
                if(arr > max){
                    max = arr;
                }
            }
            console.log(max);
            
            
            //Q4. find max number among array;
            
            let arrNum1 = [162,2,3,21,44,21];
            let min = Infinity;
            
            for(let arr of arrNum){
                if(arr < min){
                    min = arr;
                }
            }
            console.log(min);
            
            //Q5. sum of all element of array;
            
            let arrNum2 = [162,21,3,221,44,21];
            let sum = 0;
            for(let arr of arrNum2){
                sum += arr;
            }
            console.log(sum);
            
            //Q6. avg of all element of array;
            
            let arrNum3 = [162,21,3,221,44,21];
            let sum1 = 0;
            for(let arr of arrNum2){
                sum1 += arr;
            }
            console.log(Math.floor(sum1/arrNum3.length));
            
            //Q7. Check if an array contains a given value (e.g. 5).
            
            let arr1 = [1,2,3,5,6,7,9];
            
            if(arr1.includes(15)){
                console.log("Array contain number");
                
            }
            
            //Q8. Remove duplicates from an array (return a new array without duplicates).
            
            let arr2 = [1,2,2,1,4,5,6,7,8];
            let removeDuplicate = [... new Set(arr2)];
            console.log(removeDuplicate);
            arr2.push(211);
            removeDuplicate.push(322);
            console.log(arr2);
            console.log(removeDuplicate);





