
console.log("========== Q1: IDENTIFY DATA TYPES ==========");

// Number
let numberValue = 25;
console.log("Number Value:", numberValue);
console.log("Number Type:", typeof numberValue);

// String
let stringValue = "Hello JavaScript";
console.log("String Value:", stringValue);
console.log("String Type:", typeof stringValue);

// Boolean
let booleanValue = true;
console.log("Boolean Value:", booleanValue);
console.log("Boolean Type:", typeof booleanValue);

// Undefined
let undefinedValue;
console.log("Undefined Value:", undefinedValue);
console.log("Undefined Type:", typeof undefinedValue);

// Null
let nullValue = null;
console.log("Null Value:", nullValue);
console.log("Null Type:", typeof nullValue);

// Object
let student = {
    name: "Parth Kulkarni",
    age: 21,
    course: "CSE AIML"
};
console.log("Object Value:", student);
console.log("Object Type:", typeof student);

// Array
let subjects = ["JavaScript", "Python", "Java", "DBMS"];
console.log("Array Value:", subjects);
console.log("Array Type:", typeof subjects);
console.log("Actual Array Check:", Array.isArray(subjects));


console.log("========== Q2: BASIC OPERATIONS ==========");

let num1 = 20;
let num2 = 5;

console.log("First Number:", num1);
console.log("Second Number:", num2);

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);


console.log("========== Q3: STRING OPERATIONS ==========");

let fullName = "Parth Kulkarni";

console.log("Full Name:", fullName);
console.log("String Length:", fullName.length);
console.log("Uppercase:", fullName.toUpperCase());
console.log("Lowercase:", fullName.toLowerCase());
console.log("First Character:", fullName.charAt(0));


console.log("========== Q4: SIMPLE FUNCTION ==========");

function greet() {
    console.log("Hello, Welcome to JavaScript!");
}

greet();


console.log("========== Q5: FUNCTION WITH PARAMETERS ==========");

function add(a, b) {
    return a + b;
}

let sum = add(10, 20);
console.log("Addition Result:", sum);


console.log("========== Q6: FUNCTION WITH RETURN VALUE ==========");

function isEven(num) {
    if (num % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log("Is 10 Even?", isEven(10));
console.log("Is 7 Even?", isEven(7));


console.log("========== Q7: ARROW FUNCTION ==========");

const square = (num) => {
    return num * num;
};

console.log("Square of 5:", square(5));
console.log("Square of 10:", square(10));


console.log("========== Q8: DEFAULT PARAMETERS ==========");

function calculateArea(radius = 1) {
    const area = Math.PI * radius * radius;
    return area;
}

console.log("Area with Default Radius:", calculateArea());
console.log("Area with Radius 5:", calculateArea(5));
