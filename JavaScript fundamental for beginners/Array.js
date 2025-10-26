//Array are special types of object.
let grocery = [];

//.push() -  method is used to add the last element from an array.
grocery.push("eggs");
let pushResult = grocery.push("sausages" , "ketchup");

//.unshift() -  method is used to add the first element from an array
let unshiftResult = grocery.unshift("coffee");

//.pop() - method is used to remove the last element from an array.
let ketchup = grocery.pop();

//.shift() -  method is used to remove the first element from an array.
let coffee = grocery.shift()

let groceryList = ["apples" , "Bananas" , "Outmeal" , "Milk" , "avocado"];
let OutmealIndex = groceryList.indexOf("Outmeal");
let hasMilk = groceryList.includes("Milk");

//.filter() - To filter out an array.
let aFoods = groceryList.filter(items => items.startsWith("a"));
let sixLetterFoods = groceryList.filter(items => items.length === 6);

let people = [
    { name: "mark" , age:23 },
    { name: "lucy" , age:15 },
    { name: "jack" , age:15 },
    { name: "Alice" , age:25 },
    { name: "jane" , age:30 },
]
let canDrink = people.filter( person => person.age >= 21);
let numberOfDrinks = canDrink.length;

let longNames = people.filter(person => person.name.length > 4);

//... - it is called spread operator, which is used for copying what's being written before
let peopleCopy = [...people];
peopleCopy.push({name:"chocolate" , age:28});
console.log(peopleCopy);
//console.log(people); // they can't contain the same length

//Deep copy - (1) A deepCopy creates a completely independent copy of an object or array — including 
//all nested objects or arrays inside it.

//(2) Changing deepCopy does NOT affect original

let nameOfPeopleCopy = JSON.parse(JSON.stringify(people));
peopleCopy[0].name = "Json";
console.log(nameOfPeopleCopy);

// .sort() - is a method in JavaScript used to arrange elements in an array — usually in alphabetical or numerical order.
let sorted = groceryList.sort();
console.log(sorted);

//sorting by length
let sortedByLen = [...groceryList].sort((a,b) => a.length - b.length);

let shoppinglist = [
    { name:"apple" , quantity:6},
    { name:"Bananas" , quantity:5},
    { name:"Outmeal" , quantity:3},
    { name:"avocado" , quantity:4},
];
//To sort in an ascending order
let ascending = [...shoppinglist].sort((a,b) => a.quantity - b.quantity);
let descending = [...shoppinglist].sort((a,b) => b.quantity - a.quantity);

let isSomeZero = shoppinglist.some(items => items.quantity === 0);
console.log(isSomeZero);

let isEveryZero = shoppinglist.every(items => items.quantity > 0);
console.log(isEveryZero);

//Map && forEach
//Map() - it is used in transforming data and returning new array

//forEach() - it is used loop through each element in an array and perform a 
// specific action on each item does not return a new array .

// 📌 When to use .map() instead of .forEach():
// When you want to transform the data and return a new array.

// Use .map() only if you're storing or using the result.

// If you're just printing or logging, stick with .forEach().

let mappingList = shoppinglist.map(items => items.name.toUpperCase());
console.log(mappingList);

shoppinglist.forEach( items => console.log(`${items.name} - ${items.quantity}`));
console.log(shoppinglist);

//for adding to each items.
shoppinglist.forEach( items => {
    items.quantity += 2 ;
});

let numbers = [3, 2, 5, 6, 8];
let multipliedNumbers = numbers.map(num => num *= 10 );
multipliedNumbers.forEach( num => console.log(num));

let student = multipliedNumbers.map((num , index) => ({
   name: `student-${index}` ,
   grade: num
}));

student.forEach( student => console.log( `${student.name} - ${student.grade}`));

//.join() and .reduce();

//.join() - Converts an array into a single string, joining all the elements with a separator (like a comma, space, etc.).

//.reduce() - Reduces an array to a single value by applying a function to each element and accumulating the result.

let groceryJoin = shoppinglist.map( items => items.name).join(",");
console.log(groceryJoin);

//reduce() it is used to accumulate a single value from an array element
let itemCount = shoppinglist.reduce((sum , item ) => sum + item.quantity , 0);
console.log(itemCount);

// Multidimensional array
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
let element = matrix[1][2];
console.log(element);

let flatMatrix = matrix.flat();