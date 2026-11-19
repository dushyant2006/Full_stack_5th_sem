async function val1(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("val1");
        }, 1000);
    });
}
async function val2(str){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(`val2 ${str}`);
        }, 1000);
    });
}
async function test(){
    console.log("calling");
   const res= await val1();
   const res2= await val2(res);
    console.log(res2);

}
test();
