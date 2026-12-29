let age = 29;

console.log(age++);
console.log(++age);
age += 20;

console.log(age);

const value1 = 30;
const value2 = 25;
console.log(value1 > value2);
console.log(value1 < value2);
console.log(value1 >= 30);
console.log(value2 <= 23);
console.log(value1 === value2);

// Voting Checker

const votersAge = Number(prompt("Please enter your age"));

if (votersAge >= 18) {
  console.log("You are eligible to vote");
} else {
  console.log("You are not eligible to vote");
}

// Grade Program
const score = Number(prompt("Please enter score"));

if (score > 100 || score < 0) {
  console.log("Please enter a valid score");
} else if (score >= 70) {
  console.log("Grade A");
} else if (score >= 60 && score < 70) {
  console.log("Grade B");
} else if (score >= 50 && score < 60) {
  console.log("Grade C");
} else if (score >= 45 && score < 50) {
  console.log("Grade D");
} else if (score >= 40 && score < 45) {
  console.log("Grade E");
} else {
  console.log("Grade F");
}

// Login Program
const username = "delight";
const password = "delight@123";

const usernamePrompt = prompt("Please enter your username");
const passwordPrompt = prompt("Please enter your password");

if (username === usernamePrompt && password === passwordPrompt) {
  console.log("Login successful");
} else {
  console.log("Incorrect username or password");
}
