class Student{
    constructor(first_name, last_name){
        this.first_name=first_name;
        this.last_name=last_name;
    }
    showName(){
        return `${this.first_name} ${this.last_name}`
    }
}
let s= new Student("Dushyant" , "Sharma");
s.first_name="ABC";
console.log(s.showName());

let s1=new Student("A"  , "B");
console.log(s1.showName());