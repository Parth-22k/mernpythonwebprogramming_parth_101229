
// Q3. Select main heading using getElementById()

const heading = document.getElementById("mainHeading");

console.log("Q3. Main Heading:");
console.log(heading);


// Q4. Select all course rows using getElementsByClassName()

const courses = document.getElementsByClassName("course");

console.log("Q4. All Course Rows:");
console.log(courses);


// Q5. Select all table rows using getElementsByTagName()

const rows = document.getElementsByTagName("tr");

console.log("Q5. All Table Rows:");
console.log(rows);


// Q6. Select elements using querySelector()

// Select main heading using ID
const mainHeading = document.querySelector("#mainHeading");

// Select first course row using class
const firstCourse = document.querySelector(".course");

// Select course table using tag name
const table = document.querySelector("table");

console.log("Q6. Selected Elements:");

console.log(mainHeading);
console.log(firstCourse);
console.log(table);


// Q7. Change main heading using innerText

heading.innerText = "Sunbeam Academic Management System";


// Q8. Change subheading using innerHTML

const subHeading = document.getElementById("subHeading");

subHeading.innerHTML = "<b>Available Courses at Sunbeam Infotech</b>";
