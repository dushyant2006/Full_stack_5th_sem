function add(fn){
    let obj={};
    return function(x,y){
        let key = `x,y`;
        if(obj.hasOwnProperty(key)){
            console.log("from Cache");
            return obj[key];
        }
        let res  = fn(x,y);
        obj[key] =res;
        return obj[key];

    }
}
const Add = add((a,b)=>{
    return a+b;
})
console.log(Add(2,3));
console.log(Add(2,1));
console.log(Add(2,3));
console.log(Add(1,2));