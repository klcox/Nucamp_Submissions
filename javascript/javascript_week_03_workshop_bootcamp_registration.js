class Student {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    getInfo() {
        console.log(`Student Name: ${this.name}, Email: ${this.email}`)
    }
}


class Bootcamp {
    constructor(name, level, students = []) {
        this.name = name;
        this.level = level;
        this.students = students;
    }

    getInfo() {
        console.log(`Bootcamp Name: ${this.name}, Level: ${this.level}`)
    }

    registerStudent(studentToRegister) {              
        
        if ((!studentToRegister.name) || (!studentToRegister.email)) {
            console.log("Invalid name or email.");
            return false;
        }

        for (let student of this.students) {                    
            if (student.email === studentToRegister.email) {              
                console.log(`${studentToRegister.email} is already registered.`);
                return false;                    
            } 
        } 
            
        this.students.push(studentToRegister);                          
        console.log(`Success! ${studentToRegister.name} is now registered for the ${this.name} bootcamp.`);
        return true;                    
    } 

    listStudents() {
        if (this.students.length === 0){
            console.log(`No students are registered to the ${this.name} bootcamp.`);
            return false;
        } else {
            console.log(`The students registered for the ${this.name} bootcamp are:`);        
            for (let registeredStudent of this.students) {            
                console.log(`Name: ${registeredStudent.name}, Email: ${registeredStudent.email}`);
            }      
            return true;
        }
    }  
} 


// TESTING


function runTest() {
    console.log(`----- TASK 1 -----\n`)

    const testStudent = new Student("Bugs Bunny", "bugs@bunny.com");
    console.log(testStudent);  // Should print student object

    testStudent.getInfo();  // Should print name and email

    if (testStudent.name === "Bugs Bunny" && testStudent.email === "bugs@bunny.com") {
        console.log("TASK 1: PASS");
    }


    console.log(`\n------ TASK 2 -----\n`)

    const reactBootcamp = new Bootcamp("React", "Advanced");
    console.log(reactBootcamp);  // Should print bootcamp object

    reactBootcamp.getInfo();  // Should print name and level

    if ( reactBootcamp.name === "React" && reactBootcamp.level === "Advanced"
            && Array.isArray(reactBootcamp.students) && reactBootcamp.students.length === 0) {
        console.log('TASK 2: PASS');
    }


    console.log(`\n------ TASK 3 -----\n`)

    const attemptOne = reactBootcamp.registerStudent(testStudent);  // Should be successful

    const attemptTwo = reactBootcamp.registerStudent(testStudent);  // Should produce a message indicating the student already exists

    const attemptThree = reactBootcamp.registerStudent(new Student("Babs Bunny"));  // Should produce a message indicating the name/email is invalid
    
    if ( attemptOne && !attemptTwo && !attemptThree) {
        console.log("TASK 3: PASS");
    }


    console.log(`\n------ TASK 4 -----\n`)

    reactBootcamp.registerStudent(new Student("Babs Bunny", "babs@bunny.com"));
    if (reactBootcamp.listStudents()) {
        console.log("TASK 4: PASS 1/2");
    }
    reactBootcamp.students = [];
    if (!reactBootcamp.listStudents()) {
        console.log("TASK 4: PASS 2/2");
    }
};


runTest();