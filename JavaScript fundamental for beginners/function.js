// The word function in JavaScript is a keyword used to declare a function — which is a block of code
//  designed to perform a specific task.

// function functionName(parameter1, parameter2){
//     code
// }
// functionName(argument1, argument2);

function greeting(firstName , secondName){
    console.log(`Hello ${firstName} ${secondName}! welcome to our shop!`);
}
greeting("Jane" , "Novak");

let cart = [];

function getItemsCount(){
    return cart.length;
}

let itemCount = getItemsCount();
console.log(`You have ${itemCount} items in your Cart!`);

function addNumbers(x, y){
    let  addition = x + y;
    return addition
}
console.log(addNumbers(4,3));

//OR

function sum(x, y){
    return x + y
}
console.log(sum(4,3));

// Arrow functions (=>) are a shorter way to write functions in JavaScript. They are often used for 
// simple and quick operations, especially when working with arrays like .map(), .filter(), and .forEach().

let shoppingCart = [];

let addItem = function(item){
    shoppingCart.push(item);
} 

addItem("Catnip");
addItem("Canned Food");

console.log(shoppingCart);

let itemCounts = function(){
    return shoppingCart.length;
}

//OR

// let itemCounts = () => shoppingCart.length

let itemList = function(){
    return shoppingCart.join(",");
}

//OR

// let itemCounts = () => shoppingCart.join(',');

console.log(`There are ${itemCounts()} items in your cart: ${itemList()}`);

let addItemArrow = (item) => {
    console.log(`Added ${item} to shopping cart.`);
    return shoppingCart.push(item);
}

console.log(`Item count is now ${addItemArrow("Toy mouse")}`);

//Challenge - To Calculate Area

let calculateArea = ( length, width) => {
   return length * width ; 
}

console.log(calculateArea(5,6));

let isEven = function(number){
    return number % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));

const max = (a, b) => a > b ? a : b;
console.log(max(10, 20));
console.log(max(50,10));

//Global Scope - Variable declared outside any function have global scope. Accesible anywhere in the code.
//Local Scope - variable declared inside a function have local scope .Accesible only within that function.
//Block Scope - variable declared within a block have block scopee, Accesible only within that block

let shopName = "Zoolandia";

function welcome(){
   console.log(`welcome to ${shopName}!!!`);
}
welcome();

// Differences btwn let and const.
//let - it is re_declarable while const - it is not re_declarable.

//callback() - It is a function used in passing an argument.

function processString(callback){
    const str = prompt("please enter a string to process");
    const result = callback(str);
    
    alert(result);
}

function strToUpperCase(str){
    return str.toUpperCase();
}

function reverseString(str){
    return str.split('').reverse().join('');
}

processString(strToUpperCase);
processString(reverseString);

function greet(name) {
    return "Hello " + name;
}

function processName(callback) {
    const name = "Ali";
    console.log(callback(name));  // callback is greet
}

processName(greet);  // greet is the callback function

//IIFE() - Immediately invoked functions expression 

// (1) To Run Code Immediately:
// It allows you to execute a function as soon as it’s defined without needing to call it later.

// (2) It is also used to make data private
(function(){
    console.log("This function runs now!")
})();

(function(name){
    console.log(`Hello,${name}!`)
})("Alice");

const result = (function(){
    const privateVariable = 'This is private';
    return privateVariable;
})();
console.log(result);


//Challenge

(function (a, b){
    console.log(a + b);
})(5, 10);

const sum = (function(a, b){
    return a + b;
})();


//Rest Parameter(...)
let shoppingBoat = [];

function addItemToBoat(item1, item2){
    return shoppingBoat.push(item1, item2);
}

addItemToBoat("catnip", "Cat food");
console.log(`The shopping boat state: ${shoppingBoat}`);

// For customers to be able to add item
//The syntax parameter is used when the items to be added is unknown

//Spread Operator(...) - Expands an iterable (like an array) into indiividual elements.
//It is used for merging arrays and passing array elements as function element

//Rest parameter(...) - gathers multiple arguments into an array.It is useful
//for functions that accept an indefinite number of arguments.

function addItemsToCart(...item){
    return shoppingBoat.push(...item);
}

let itemsToAdd = ["catnip", "Cat food"]
addItemsToCart(...itemsToAdd);
console.log(`The shopping boat state: ${shoppingBoat}`);

//Chanllenge

function addPrices(taxRate, ...prices){
   let total = 0;

   for(let price of prices){
     total += price;
   }

   return total + (total * taxRate);
}
console.log(addPrices(0.1, 10, 20, 30));

let prices = [5,15,25,35];

console.log(addPrices(0.2, ...prices));


//Default parameter - Allow you to set default values for functions parameters,
//used if no value is passed.

//Optional parameter - Parameter that can be left out when calling a function,
//in which case they will be undefined.

function greet(name){
    console.log(`Hello, ${name}!`);
}

greet(); // output is Hello, Undefined!
greet("Alice") // output is Hello, Alice

// Example of default value

function greet(name = "Customer"){
    console.log(`Hello, ${name}`);
}

greet();
greet("Abibat");

function order(item = "generic item", quantity = 1){
    console.log(`You have ordered ${quantity} ${item}(s)`);
}

order();
order("burger");
order("Burger" , 3);

//Challenge

function greetCustomer(name, loyaltyLevel = "Regular") {
   console.log( `Hello, ${name}! you are a ${loyaltyLevel} customer`);
}

greetCustomer("Jane");
greetCustomer("Alice" , "VIP");

function applyDiscount(price, discountRate = 0.1, couponValue = 0){
    let discount = price * discountRate;
    let finalPrice = price - discount - couponValue;

    return finalPrice;
}

console.log(applyDiscount(100));
console.log(applyDiscount(100, 0.2));
console.log(applyDiscount(100 , 0.2 , 10));


//nullish coalescing operator (??) 

// Provides a Default Value Only When null or undefined:
// It returns the right-hand value only if the left-hand value is null or undefined.

let userItemsPerPage = null;
let itemsPerPage = userItemsPerPage ?? 10;

console.log(itemsPerPage);

function greets(name){
    const userName = name ?? "Customer";
    console.log(`Hello, ${userName}!`);
}

greets('');
greets(undefined);
greets(null);
greets("Jane");

//Challenge

function createPetProfile(pet){
    const nickname = pet.nickname ?? "Unknown";
    const favoriteToy = pet.favoriteToy ?? "No favourite toy"

    return `pet profile: Nickname - ${nickname}, favorite toy - ${favoriteToy}`;
}
console.log(createPetProfile({nickname: "Fluffy"}));
console.log(createPetProfile({favoriteToy: "Ball"}));
console.log(createPetProfile({nickname: null, favoriteToy: ""}));


