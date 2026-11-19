class student{
    #aadhar_no;
    constructor(r_no, name, course){
        this.r_no = r_no;
        this.name = name;
        this.course = course;
    }
    getAadhar(){
        return this.#aadhar_no;
    }
    setAadhar(num){
        this.#aadhar_no = num;
    }
}

let s1= new student(101, "John", "MCA");
s1.setAadhar("1234 5678 9912");
console.log(s1);
