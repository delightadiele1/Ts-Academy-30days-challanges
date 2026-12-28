// logging to the console

console.log("Hello Javascript!");

// variables
const userName = "Austin Adiele Delight";
let age = 29;
const institution = "TechSphere Academy";
const course = "Software Development";

// identifying datatype
console.log(`The data type for userName is ${typeof userName}`);
console.log(`The datatype for age is ${typeof age}`);

const country = "Nigeria";
const numOfStates = 36;
const isStudent = true;
console.log(`country${typeof country}`);
console.log(`country${typeof numOfStates}`);
console.log(`country${typeof isStudent}`);

// template literals
console.log(
  `My name is ${userName}, i'm ${age} years old and a citizen of ${country}. I am currently a student of ${institution} learning ${course}`,
);

// Arithmetic operations
console.log(20 + 10);
console.log(20 - 10);
console.log(20 * 10);
console.log(20 / 10);
console.log(20 % 10);

const currentYear = 2026;
const birthYear = currentYear - age;
console.log(birthYear);
