// factorial calculation using memoization
function memorize(fn){
  const cache={};
    return function(x){
        if(cache[x]){
            console.log('Fetching from cache');
            return cache[x];
        }
        const result = fn(x);
        cache[x] = result;
        return result;
    }
}
const factorial = memorize(function(n){
    if(n === 0 || n === 1){
        return 1;
    }
    return n * factorial(n-1);
});
console.log(factorial(5));
console.log(factorial(5));
console.log(factorial(6));