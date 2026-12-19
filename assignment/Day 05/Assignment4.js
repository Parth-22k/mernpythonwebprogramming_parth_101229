// Q1. Student Object and JSON Handling

let student = {
    studentId: 101,
    fullName: "Parth Kulkarni",
    email: "parth@gmail.com",
    course: "CSE",
    marks: [85, 78, 90, 67, 88]
};

console.log("Student Object:", student);

let jsonString = JSON.stringify(student);
console.log("JSON String:", jsonString);

let studentObject = JSON.parse(jsonString);
console.log("JavaScript Object:", studentObject);


// Q2. Student List Using Arrays

let students = ["Parth", "Rahul", "Amit", "Sneha"];

console.log("Student List:", students);

students.push("Priya");
console.log("After Adding Student:", students);

students.shift();
console.log("After Removing First Student:", students);

console.log("Total Students:", students.length);

console.log("Last Student:", students[students.length - 1]);


// Q3. Marks Processing Using Array Methods

let marks = [35, 67, 82, 49, 90, 58];

let passedMarks = marks.filter(mark => mark >= 50);
console.log("Passed Students Marks:", passedMarks);

let percentages = marks.map(mark => mark + "%");
console.log("Percentage Format:", percentages);

let above85 = marks.some(mark => mark > 85);
console.log("Any Student Scored Above 85:", above85);