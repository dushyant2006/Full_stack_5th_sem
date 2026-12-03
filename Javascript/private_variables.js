class student{
    #roll_no;
    constructor(r_no, first_name, last_name){
        this.#roll_no=r_no;
        this.first_name=first_name;
        this.last_name=last_name;
    }
    showDetails(){
        return `Roll No: ${this.#roll_no} Name: ${this.first_name} ${this.last_name}`;
    }
    getRollNo(){
        return this.#roll_no;
    }
    
}
let s1= new student(101, "John", "Doe");
    s1.first_name="ABC";
    s1.last_name="XYZ";
    console.log(s1.showDetails());