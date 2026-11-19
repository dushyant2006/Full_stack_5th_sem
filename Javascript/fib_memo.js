// fibonacci series using memorization

function memorize(fn){
  const cache={};   
    return function(x){
        if(cache[x]){
            console.log('Fetching from cache');
            return cache[x];
        }
        const result = fn(x);
        cache[x] = result;
        console.log('Computing and caching result');
        return result;
    }
}

const fib = memorize(function(n){
    if(n === 0 || n === 1){
        return n;
    }
    return fib(n - 1) + fib(n - 2);
});

console.log(fib(10));
console.log(fib(10));
console.log(fib(11));