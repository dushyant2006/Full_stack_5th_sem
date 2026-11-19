let obj={
    name:"GLA"
}
let myObj=Object.create(obj);
console.log(myObj.name);
// first functional model of any object is the prototype model. In this model, we can create an object and then create another object from it. The new object will have access to the properties and methods of the original object through the prototype chain. This allows for inheritance and code reuse in JavaScript.