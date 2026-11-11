//calculator

const { AdditiveAnimationBlendMode } = require("three128/src/constants.js");

// let number1 = prompt("enter first number");
// let number2 = prompt("enter second number");

// console.log(number1 + number2); // this will concatenate the two numbers as strings  

// CALCULATOR

let number1 = Number(prompt("Enter first number"));
let number2 = Number(prompt("Enter second number"));


let answer= number1 + number2;
console.log(answer);
console.log("The sum of " + number1 + " and " + number2 + " is: " + answer);