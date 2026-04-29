
function fibonacci(n){
    let fib = [0,1];
    let i = 2;
    while(i < n){
        fib[i]= fib[i-1] + fib[i-2];
        i++;
    }
    return fib;
}

console.log(fibonacci(10))

// alternative solution;

function fibonacci2(n){
    let a = 0; let b = 1; let c;
    let fib = [a,b];
    for(let i=2; i<n; i++){
        c = a + b;
        fib.push(c);
        a = b;
        b = c;
    }
    return fib;
}
console.log(fibonacci2(15))


// 3rd patry 
// drop
// back up and recover; 

// rebase;
// same branch name; in d
// drop;
// senarios, ... 