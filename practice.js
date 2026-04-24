/*You are working as a developer for a local café that needs a system to track
customer orders. The café serves drinks and pastries, each of which are stored in
their own array.
Your task is to use the .length property to track the number of items in the
café’s order system dynamically.
Tasks
Task 1: Create the Order System
Create two arrays:
● The drinks array stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The pastry array stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).*/

let drinks = ["Latte", "Espresso", "Tea"];
let pastries = ["Muffin", "Bagel", "Croissant"];

// Task 2: Log the number of drinks and number of pastries by using .length on each
// row.
console.log("Number of drinks: ", drinks.length);
console.log("Number of pasteries: ", pastries.length);

// Task 3: Access Orders Using Bracket Notation
// Use bracket notation to log a specific drink and a specific pastry using
// hardcoded numbers. For example, you might want to log the first drink and last
// pastry. Do this for three combinations.
console.log(drinks[0] + " and " + pastries[1]);
console.log(drinks[2] + " and " + pastries[2]);
console.log(drinks[1] + " and " + pastries[0]);

//Task 4: Access Orders Dynamically with Variables
let drink; 
let pastry; 
for (let i = 0; i < drinks.length; i++) {
  console.log(drinks[i] + " and " + pastries[i]);
}

// Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
// dynamically adjusts to the number of items using .length.
for (let i = 0; i < drinks.length; i++) {
  console.log(drinks[i]);
}
/*Task 6: Add a New Order & Track Length
Suppose a new order has been placed: a customer ordered a flat white. Add “flat
white” to the drinks category dynamically. Log the updated number of drinks after
the addition.
Declare two variables and use them with bracket notation to log the selected order
dynamically*/
let newDrink = "Flat White"; 
drinks.push(newDrink);
console.log("Updated umber of drinks: ", drinks.length);

let drinkIndex = 2;
let pastryIndex = 0;
console.log("Favorite drink is", drinks[drinkIndex], "and favorite pastry is", pastries[pastryIndex]);

