let student = {
    name : "Editing",
    age : 20,
    department : "Electrical and Electronics engineering " ,
    supervisor : {
        firstName : "ADIMALD",
        lastName : "DHULQARNAIN",
    }
};
console.log(student.supervisor.firstName);
console.log(student["department"]);

let copiedStudent = {...student};
console.log(copiedStudent);

// JSON - Javascript object notation( it also stores his value and key as object);
//(i) it is used in transferring data from client to server
//(ii)JSON can also be used to save data in files (like .json) — e.g., configuration, database exports, etc

// (i) how to convert javascript to json(JSON.stringify is being used) 
let stusentJSON = JSON.stringify(student);
console.log(stusentJSON);

// (ii) and vice versa (JSON.parse() is being used);
let parsedStudent = JSON.parse(stusentJSON);
console.log(parsedStudent);

// used in sharing the same object
// let bartender = student;
// bartender.name = "Al_Maleeqy";
// bartender.age = 29;
// bartender.department = "Aeronatics engineering";
// bartender.supervisor.firstName = "Abdulmaleeq";
// bartender.supervisor.lastName = "Adisa";
// console.log(bartender);

let bartenderObject = {
    name: "Al_Maleeqy",
    age: 29,
    department: "Aeronatics engineering",
    // startDate: new Date(2023, 3, 25),
    supervisor : {
        firstName: "ADIMALD",
        lastName: "DHULQARNAIN",
    }
};
bartenderObject.startDate = new Date(2024, 5, 15);
student.startDate = new Date(2023, 3, 25);

//Object method
// .hasOwnProperty() to know if an object contains a specific property. with a boolean answer
let studentHasSalary = student.hasOwnProperty("salary");
let bartenderHasSalary = bartenderObject.hasOwnProperty("salary");
console.log(bartenderHasSalary);

//.keys() - returns an array of an object's property names (keys) 
let bartenderKeys = Object.keys(bartenderObject);
let studentKeys = Object.keys(student);
console.log(bartenderKeys);

//.value() - returns an array of an object property values
let bartenderValue = Object.values(bartenderObject);
let studentValue = Object.values(student);
console.log(student);

//.entries() - prompt the object properties in form of an array i.e [keys , value] pairs.
let bartenderEntries = Object.entries(bartenderObject);
let studentEntries = Object.entries(student);
console.log(studentEntries);

//.freeze() - freeze an object making it immutable i.e the object wont be changeable;
Object.freeze(bartenderObject);
bartenderObject.firstName = "Al_Maleeqy";
console.log(bartenderObject);

//Object Math
//.max() & .min() - It is used for finding the max and min values from a list of numbers.
let oldest = Math.max(bartenderObject.age , student.age);
console.log(oldest);

let youngest = Math.min(bartenderObject.age , student.age);
console.log(youngest);

let currentDate = new Date();
console.log(`current date and time ${currentDate}`);

//new Date() - to create date object
//.getFullYear() , .getMonth() , .getDate() - to get the individual components of a date.
//.toLocaleDateString() - to format dates into a more readable format.

let year = bartenderObject.startDate.getFullYear();
let month = bartenderObject.startDate.getMonth();
let day = bartenderObject.startDate.getDate();
console.log(`bartender start date ${year}/${month}/${day}`);

//OR

let options = { year:'numeric', month:'long', day:'numeric'};
console.log(bartenderObject.startDate.toLocaleDateString('en-EN' , options));



//Challenge

let firstStudent = {
name:"Alice",
age:"16",
grade:"85",
"lesson fee" : $20,
}

let secondStudent = {
name:"Bob",
age:"16",
grade:"85",
"lesson fee" : $20,
}

let thirdStudent = {
"name":"Charlie",
"age":"17",
"grade":"92",
"lessonFee" : $35,
}
let studentThree = JSON.parse(thirdStudent);

firstStudent.subject = "Mathematics";
secondStudent.subject = "Mathematics";

firstStudent.nextLessonDate = new Date(2024 , 6 , 4);
secondStudent.nextLessonDate = new Date(2024 , 6 , 5);
thirdStudent.nextLessonDate = new Date(2024 , 6 , 4);

let highestScore = Math.max(firstStudent.grade , secondStudent.grade , thirdStudent.grade);
let lowestScore = Math.min(firstStudent.grade , secondStudent.grade , thirdStudent.grade);

Object.freeze(thirdStudent);
student.name = "change name";


