var randomNumber1 = Math.floor(Math.random() * 6) + 1; // 1- 6
var imageSourced = "dice" + randomNumber1 + ".png"; //dice1.png - dice6.png
var imageNeeded = "images/" + imageSourced ; // Images/dice.1png -  Images/dice6.png
var player1 = document.querySelectorAll("img")[0].setAttribute("src" , imageNeeded);

var randomNumber2 = Math.floor(Math.random() * 6) + 1 ;
var imageSourced = "images/dice" + randomNumber2 + ".png";
var player2 = document.querySelectorAll("img")[1].setAttribute("src" , imageSourced);

if(randomNumber1 > randomNumber2){
document.querySelector("h1").innerHTML = "🚩Player 1 win!";
}
else if(randomNumber2 > randomNumber1){
document.querySelector("h1").innerHTML = "player 2 win!🚩";
}
else{
    document.querySelector("h1").innerHTML = "Draw!";
}