//alert("Assalamu Alaykum!!!");
//prompt("what is your Name?");

/*var myName = "Anjela";
var yourName = "Amina"
var yourName = prompt("what is your name")
window.alert("My name is" + myName + ", welcome to my home " + yourName);
*/

/*how to change variable values
var a = "8";
var b = "3";
var  c = a;
a = b;
b = c;
*/

// Strings and strings_length
//alert("hello" + " " + "world")

//you have written __ letters, you have __ letters Left
/*let tweet = prompt("compose your tweet");
let tweetCount = tweet.length;
let name = alert("you have written " + tweetCount + " characters, you have " + ( 140 - tweetCount ) + " characters remaining");
*/

//Slice
/*let name = "Anjela"
name.slice(1,2)*/
//alert(prompt("compose your tweet").slice(0,182));

//Changing casing in text
//var name = "Anjela"
//name.toUpperCase();
//name.toLowerCase();

/* upperCase = name.toUpperCase();
alert("Hello " + upperCase)*/

//create a var that stores the name that users enter via prompt
/*var name = prompt("what is your name?")

//2. capitalize the first letter of their names;
//a. Isolate the first character 
 var firstChar = name.slice(0,1);

//b. Turn the first letter to upperCase
var upperCasefirstChar = firstChar.toUpperCase();

//c. Isolate the rest of the name
var restOfName = name.slice(1,name.length)

//Change the rest of name to LowerCase
restOfName = restOfName.toLowerCase();

//e. concactenate the fist character with the rest of the character
var capitalisedName = upperCasefirstChar + restOfName;

//3.We use the capitalised version of their name to greet them.
alert("hello " + capitalisedName);
*/

//Basic arithmetic modulo
//var cost = (4+5)*2;

/*let dogAge = prompt("How Old Is Your Dog?")
let humanAge = (dogAge - 2)*4 + 21;
alert("Your Dog is " + humanAge + " in Human Years" );
*/

//(x-- means x-1)
/*var x = 5;
x--; */

/*var x = 5;
var y = 4;
x+=y;
alert(x)
*/

/*var num = 12;
num /=3;
alert(num);
*/

/*var a = 16 % 4;
alert(a);
*/

/*var x = 3;
var y = x++;
//y +=1;
alert(y);*/

//Functions - They allow to create a series of instruction
//Functions names(){}
//math.floor() - is used for roundind up in Javascript.

/*function lifeInWeeks(age){
 var yearsRemaining = 95 - age;
 var days = yearsRemaining * 365;
 var weeks = yearsRemaining * 52;
 var months =  yearsRemaining * 12;
 console.log("You have " + days + " days," + weeks + " weeks, and " + months + " months left.");
}
*/

//Functions(outputs and return values (calling the Functions))

/*function getMilk(money){
 var change = Math.floor(money / 1.5);
 return calChange(money % 1.5);
 console.log("Buy " + calChange(money / 1.5) + " Bootles of milk")
}

function calcBottles(startingMoney,costPerBottle){
 var numOfBottles = Math.floor(startingMoney / costPerBottle);
 return  numOfBottles;
}

function calChange(startingAmount, costPerBottle){
var  change = startingAmount % costPerBottle;
return change;
}
*/

//Math.round() - It is used in rounding up numbers
//Math.pow() - It is used instead of using raised to the power 

/*
function bmlCalculator(weight , height){
 var bml = weight / Math.pow(height,2);
 return Math.round(bml);
}
var bml = bmlCalculator(60,12)
console.log(bml);
*/

// Math.random() - Random Number Generation.  (It is used in returning a floating number,0 inclusive but not up to 1 i.e 0 - 0.9999999n)
/*
var n = Math.random();
n = n *6;
n = Math.floor(n) + 1; //(To get numbers between 1 and 6)
console.log(n);
*/

//loveScore Challenge
//Conditional statement If and Else...
//else if () -  to specify a new condition to test, if the first condition is false.
//&& - means And // - means or

/*
var name1 = prompt("What is the name of the first user");
var name2 = prompt("What is the name of the second user ");
var loveScore = Math.random();
//bothNames = bothNames * 100;
loveScore = Math.floor(loveScore * 100) + 1;
 if(loveScore > 50 && loveScore <= 100 ){
  alert("Your lovescore is " + loveScore + "%, you are compatible")
 }
else if(loveScore <= 49 && loveScore >=30 ){
  alert("Your lovescore is " + loveScore + "%, make eachother deh go una way")
 }
else {
 alert("Your lovescore is " + loveScore +  "% ,then both of you are deceiving yourself.");
}
*/


// It is equal to (===), It is not equal to (!==), Greater than equal to (>=), lesser than equal to (<=).
//The differences between three and two equal to is that, 2 doesn't care about datatype while three cares about it.
/*
var a  = 1;
var b = "1";
if(a===b){
 console.log("yes");
}else{
 console.log("no");
}
*/
/*var c = 2;
var d ="2";
if(c==d){
 console.log("yes");
}else{
 console.log("no");
}*/

//A leap year Challenge
/*
function isLeap(year){
if( year % 4 === 0){

 if( year % 100 === 0){
  
  if( year % 400 === 0){
   return "leap year"
  }else{
   return "not a leap year"
  }
 }else{
  return "leap year";
 }
}else{
 return "Not a leap year";
}
}
 var year = prompt("input any year to check");
console.log(isLeap(year));
*/

//Array[] - They are collection of items that are related and they can stored together in the same variable;
// ArrayName.includes() - It is used to find out if an Array include a particular value.
//ArrayName.push() - It is used for adding new Array but will be added to the end and not randomly added.
//ArrayName.pop() - opposite of ArrayName
/*
var nameList = ["Abdulmaleeq" ,"Dhulqarnain", "saheed", "Idris" , " Abdulroqeeb"];
var searchName = prompt("What is your Name");
if(nameList.includes(searchName)){
 alert("you are welcome");
}else{
 alert("Try another time");
}
*/

//fizzbuzz Challenge
/*
let output = [];
let count = 1;
function fizzBuzz(){
while( count <= 100 ){
 if( count % 3 === 0 && count % 5 === 0){
 output.push("fizzbuzz");
 }
else if( count % 3 === 0){
 output.push("fizz");
}
 else if( count % 5 === 0){
  output.push("buzz");
 }
else{
 output.push(count);
}
 count++;
 console.log(output);
}
}
*/
//for loop();
/*
for( i = 0 (where to start); i<5(where to end); i++(how to interate)){
 console.log(i);
}
*/
/*
let output = [];
function fizzBuzz(){
for( let count = 1; count <= 100; count++){
 if( count % 3 === 0 && count % 5 === 0){
 output.push("fizzbuzz");
 }
else if( count % 3 === 0){
 output.push("fizz");
}
 else if( count % 5 === 0){
  output.push("buzz");
 }
else{
 output.push(count);
}
 console.log(output);
}
}
*/

//Lunch Challenge.
/*
var names = ["Abdulmaleeq" , "Ben" , "Micheal" , "Furqone" , "Abdullahi"];
function whosSpending(names){
 var whoToPick = names.length
 var randomPerson = Math.floor(Math.random() * whoToPick) + 1;
 var whosPaying = names[randomPerson];
 return whosPaying;
}
console.log(whosSpending(names));
*/

//while loop() - It runs a true statement until it's no more true. (state i.e somrthingis true)
//for loop() - It run due to the number of times we specify for it.(interate).
//i - It is just a variable used in loop.
/*
var i = 1;
while( i<2){
 console.log(i);
 i++;
}
*/

//99 Bottles Challenge
/*
var numOfBottles = 99;
while(numOfBottles >= 0){
    var bottleSpell = "botttle";
    if(numOfBottles === 2){
        bottleSpell = "bottle";
    }
    console.log(numOfBottles  + " " +  bottleSpell + " of beer on the wall");
    console.log("Take one down,pass it around")
    numOfBottles--;
    console.log(numOfBottles + " " + bottleSpell + " of beer on the wall.");
}
*/

//Fibonacci Challenge
// Fibonacci is an Italian mathematimatician that came up with the Fibonacci sequence where every num is the sum of the two previous one
/*
 function fibonacciGenerator(n){
  if(n === 1){
   output = [0];
  }
  else if ( n === 2){
   output = [0,1];
  }
  else{
   output = [0,1];
   for ( i = 2; i<n; i++){
    output.push(output[output.length - 2] + output[output.length - 1]);
   }
  }
  return output;
 }
output = fibonacciGenerator(7);
console.log(output)
*/

//Array map() and forEach()
let shoppingList = [
    {name : "Apple" , quantity : 5},
    {name : "Banana" , quantity : 3},
    {name : "Carrot" , quantity : 4},
    {name : "Orange" , quantity : 10}
];
//let grocery = shoppingList.map(item => item.name );
//let grocery = shoppingList.map(item => item.name.toUpperCase());
//OR
/*
let grocery = shoppingList.map(item =>{
    return{
        name: item.name.toUpperCase(),
        quantity:item.quantity
    };
});
console.log(grocery)
*/
/*
let groceryList = shoppingList.forEach(item => {
   console.log(`${item.name} - ${item.quantity}`)
});
console.log(shoppingList)
*/
/*
let updatedList = shoppingList.forEach( item => {
    item.quantity +=2;
});
console.log(shoppingList)
*/

//Exam scores challenge
//Mine Answer
/*
 var studentRecord = [
     {name:"Hikamah", score:52},
     {name:"Aminah" , score:49},
     {name:"Aliyah" , score:42},
     {name:"Hajarah" ,score:30}
 ];
 var studentScore = studentRecord.forEach( item => {
     item.score *=10;
     console.log(`${item.name} - ${item.score}`);
 });
console.log(studentRecord)
*/

//CORRECTION
/*
let numbers = [3,2,5,6,8]
let multipliedNumbers = numbers.map(num => num * 10);
multipliedNumbers.forEach(num => console.log(num));

let student = multipliedNumbers.map((num , index) => {
   return{
    name:`Student  ${index}`,
    grade: num
   }
})
student.forEach(student => console.log(`${student.name} - ${student.grade}`));
*/

//constructor function -  Helps you build many objects with the same structure and behavior — just like a factory! 🏭
/*
function BellBoy(name , age , hasWorkPermit , languages){
    this.name = name;
    this.age = age; 
    this.hasWorkPermit = hasWorkPermit;
    this.languages = languages;  
    this.clean = function (){
        alert("Cleaning in progress.....");
    }
}

var bellboy1 = new BellBoy("Adigun" , 19 , false , ["yoruba"] );
console.log(bellboy1);
*/


//A Mini Calculator
/*function Calculator(num1, num2 ,add){
    return num1 + num2;
}
console.log(Calculator);*/