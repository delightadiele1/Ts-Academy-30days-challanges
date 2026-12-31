// Selecting Elements
const heading = document.querySelector("h1");
heading.textContent = "Welcome to The DOM";

// heading.style.color = "teal";
heading.classList.add("highlight");

// image
const image = document.querySelector("img");

const list = document.querySelector("ul");
// Mood changer
const moodChanger = document.querySelector("button");

const body = document.querySelector("body");

moodChanger.addEventListener("click", function (e) {
  const listItem = document.createElement("li");
  listItem.textContent = "Programming";
  body.style.backgroundColor = "#1d1a1a";
  body.style.color = "white";
  heading.textContent = "Document Object Model";
  list.append(listItem);
  moodChanger.classList.add("button");
  image.src = "images/6.png";
});
