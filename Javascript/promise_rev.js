let a = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve(400);
    },3000);
});
a.then((res)=>{
    console.log(res);
}).catch(err=>{
    console.log(err);
}).finally(()=>{
    console.log("Promise Finished");
});