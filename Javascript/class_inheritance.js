class Student{
    constructor(first_name, last_name){
        this.first_name=first_name;
        this.last_name=last_name;
    }
    showName(){
        return `${this.first_name} ${this.last_name}`
    }
}
class Hosteler extends Student{
    constructor(r_no, first_name, last_name, address){
        super(first_name, last_name);
        this.roll_no=r_no;
        this.address=address;
    }
    showDetails(){
        return `${this.roll_no} ${this.first_name} ${this.last_name} Address: ${this.address}`;
    }
}
let s= new Hosteler(101, "Dushyant" , "Sharma", "Haryana");
console.log(s.showDetails());