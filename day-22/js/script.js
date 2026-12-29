// Array of hobbies
const hobbies = ["Coding", "Football", "Reading", "Gaming", "Travelling"];
console.log(hobbies[0]);
console.log(hobbies.length);

// Add item to array
hobbies.push("Cooking");
console.log(hobbies);

// Remove item from array
hobbies.pop();
console.log(hobbies);

// Change an item by index

hobbies[4] = "Cooking";
console.log(hobbies);

// Printing 1-10 using a for loop
for (i = 1; i <= 10; i++) {
  console.log(i);
}

// Printing 8 times table
for (i = 1; i <= 12; i++) {
  console.log(`8 x ${i}  = ${8 * i}`);
}

// Printing hobbies in array
// forEach loop
hobbies.forEach((hobby) => console.log(`i love ${hobby}`));

// for loop
for (const hobby of hobbies) {
  console.log(`I Love ${hobby}`);
}

// While loop countdown
let num = 5;
while (num >= 0) {
  console.log(num);
  num--;
}

// calculate numbers in array
const arrNums = [23, 34, 20, 11, 33, 8, 40, 27, 36, 50];
let init = 0;
for (const arrNum of arrNums) {
  init += arrNum;
}
console.log(init);
