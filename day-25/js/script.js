const numDisplay = document.querySelector(".numDisplay");
const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const resetBtn = document.getElementById("reset");

let numCount = 0;

numDisplay.textContent = numCount;

// Add function
const addOne = function (counter) {
  return ++counter;
};

// Subtract function
const subtractOne = function (counter) {
  return --counter;
};

// Reset function
const resetCounter = function () {
  return 0;
};

// Update the counter and display when buttons are clicked
const updateCounterAndDisplay = function (counter) {
  numCount = counter;
  numDisplay.textContent = numCount;
};

// Event listener for the Add button
addBtn.addEventListener("click", (e) => {
  const counter = addOne(numCount);
  updateCounterAndDisplay(counter);
});

// Event listener for the Subtract button
subtractBtn.addEventListener("click", (e) => {
  const counter = subtractOne(numCount);
  updateCounterAndDisplay(counter);
});

// Event listener for the Reset button
resetBtn.addEventListener("click", () => {
  const counter = resetCounter();
  updateCounterAndDisplay(counter);
});

// Input field for name
const nameInput = document.getElementById("input");
const nameDisplay = document.getElementById("output");

nameInput.addEventListener("input", (e) => {
  console.log(e.target.value);
  nameDisplay.textContent = `Hello, ${e.target.value}!`;
});

// Form submission
const form = document.querySelector("form");
const message = document.querySelector(".message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.elements["name"].value.trim();
  const email = form.elements.email.value.trim();

  if (!name || !email.includes("@")) {
    message.textContent = "Please enter a valid name and email.";
    message.classList.add("error");
    message.classList.remove("success");
  } else {
    message.textContent = `Thanks ${name}! You are signed up.`;
    message.classList.add("success");
    message.classList.remove("error");
    form.reset();
  }
  console.log(name, email);
});
