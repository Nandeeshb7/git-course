// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

console.log("Try programiz.pro");

let array = [1,2,3,4,5,6,7,8,9,10,11,12,13];
let prime = true;
function isPrime(n){
    if(n <=1){
        return prime = false;
    }
    for(let i=2; i<n; i++){
        if(n % i === 0){
            return prime = false
        }
    }
    
    return true
}

let arr = []
for(let number of array){
    if(isPrime(number)){
        arr.push(number)
    }
}

console.log(arr)


for(let i=1; i<100; i++){
    
    if(i <= 1) continue;
    let prime = true;
    
    for(let j=2; j < i; j++){
        if(i % j === 0){
            prime = false;
            break;
        }
    }
    
    if(prime){
        console.log(i)
    }
}

let num = 10;
let numPrime = true;

if(num <=1){
    numPrime = false;
} else{
    for(let i=2; i<num; i++){
        if(num % i === 0){
            numPrime=false;
        }
    }
}

let resultPrime = numPrime ? `${num} is a prime number`: `${num} is a not prime number`
console.log(resultPrime)

let array = [1,2,3,4,6];
let n = 6;

let total = n* (n+1) / 2;
let sum = 0;
for(let i=0; i<array.length; i++){
    sum += array[i]
}
let missingNumber = total - sum;
console.log(missingNumber)
