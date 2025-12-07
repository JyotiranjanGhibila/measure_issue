/* 1️⃣ Prime Number Check
Concept
 A number is prime if it is divisible only by 1 and itself.
 You only check up to √n for optimization. 

Pattern Tip
Only loop till √n , not till n.
*/

function checkPrime(n){
    if(n<=1) return 'Non-Prime';

    for(let i = 2; i*i <= n;i++){
        if(n%i === 0) return 'Non-Prime'
    }

    return 'Prime'
}
// console.log(checkPrime(2))

/*
2️⃣ Reverse an Integer
Concept

Use modulo (%) to extract digits and rebuild reversed number.

Pattern Tip

Use % 10 to get last digit
Use / 10 to remove last digit
*/

function reverseString(num){
    let rev = 0;
    while(num !==0){
        const digit = num % 10;
        rev = rev * 10 + digit;
        num = Math.floor(num/10)
    }
    return rev;
}
// console.log(reverseString(1234))

/*
6️⃣ Armstrong (Narcissistic) Number
Concept

Sum of digits raised to the power of total digits = original number

Example:
153 → 1³ + 5³ + 3³ = 153
*/

function isArmstrong(num){
    let digits = num.toString().split("");
    let power = digits.length;
    let sum = digits.reduce((acc, d) => acc+Math.pow(d, power), 0)
    console.log('sum:', sum);
    return num === sum;
    
}
// console.log(isArmstrong(153))

/*
1️⃣ Problem: First Non-Repeating Character in a String
✔ Concept
Count frequency → return first char with freq = 1.
*/

function firstNonRepeatingChar(s){
    let obj = {};

    for(let ch of s){
        if(obj[ch] !== undefined){
            obj[ch]++
        }else{
            obj[ch] = 1
        }
    }

    for(let ch in obj){
        if(obj[ch] === 1) return ch
    }

    return null;
}
// console.log(firstNonRepeatingChar('aabbccddeef'))

/*
2️⃣ Problem: Find Duplicate Number in Array (Simple Version)
✔ Concept
If any element appears twice → return it.
*/

function dupInArr(arr){

    let obj = {};
    for(let i = 0;i<arr.length;i++){
        if(obj[arr[i]]) return arr[i]
        obj[arr[i]] = true;
    }

    return -1;
}
// console.log(dupInArr([1,2,3,2,1,4]))

/*
3️⃣ Problem: Are Two Strings Anagrams?
✔ Concept
Two strings are anagrams if char frequencies match.
*/

function isArnagram(s1, s2){
    // let ss1 = s1?.split('')?.sort().join();
    // let ss2 = s2?.split('')?.sort().join();
    // return ss1 === ss2;

    let obj = {};
    if(s1?.length !== s2?.length) return false;
    for(let ch of s1){
        if(obj[ch] !==undefined){
            obj[ch]++
        }else{
            obj[ch] = 1;
        }
    }

    for(let ch of s2){
        if(!obj[ch]) return false;
        obj[ch] = obj[ch]- 1
        if(obj[ch] < 0) return false;
    }

    return true;
}
// console.log(isArnagram("silent", "silent"))

// memo and currying : 

function memo(fn){
    let cach ={};
    
    return function(x){
        if(cach[x]) return cach[x];
        return cach[x] = fn(x)
    }
};

// let squar = memo(n=> n*n);
// console.log('cal-->',squar(4))
// console.log('cach-->',squar(4))