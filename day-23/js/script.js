function greet(name) {
  console.log(`Hello ${name}`);
}

greet("Delight");
greet("Prince");

// Sum of two numbers
function add(a, b) {
  return a + b;
}
const sumNumbers = add(50, 100);
console.log(sumNumbers);

// Discount calculator

function discountCalculator(price, discountPercentage) {
  const discountAmount = price * (discountPercentage / 100);
  const discountedPrice = price - discountAmount;

  return { discountAmount, discountedPrice };
}

const discountAmount = discountCalculator(200, 20);
console.log(discountAmount);

// isAdult function checker
function isAdult(age) {
  return age >= 18;
}

if (isAdult(19)) {
  console.log("Your are eligible to vote");
} else {
  console.log("You are not eligible to vote");
}

// Converting isAdult to an arrow function
const isAdult2 = (age) => age >= 18;

if (isAdult2(17)) {
  console.log("Your are eligible to vote");
} else {
  console.log("You are not eligible to vote");
}

// Default parameter
const greet2 = function (name = "Guest") {
  console.log(`Hello ${name}`);
};

greet2();
