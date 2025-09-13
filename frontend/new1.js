//print statement
console.log("SRIT")

//Data types in js

// num = 12;
// str = "hi";
// bol = true;
// bigint = 73839721947812;
//undefined
// undefined;
// null1 = null;

//var let const

var name1 = "srit";
console.log(name1);
var name2 = "hi";
console.log(name1)

let course = "csm";

let age = 20;
console.log(age)
age = 21;
console.log(age)
const givenname = "SRINIVASA RAMANUJAN INSTITUTE OF TECHNOLOGY";
console.log(givenname)

// givenname = "rit"; //error
// console.log(givenname)

//functions

function generateWelcomeMessage(name) {
    return "Welcome, " + name + "! Good Morning";
}


let welcome_message = generateWelcomeMessage(givenname);

console.log(welcome_message)

let addage = age + 2;
let subage = age - 2;
let mulage = age * 2;
let divage = age / 2;

console.log(addage)
console.log(subage)
console.log(mulage)
console.log(divage)

console.log("Webpage")

let length = 23;
let width = 11;
area = length * width;
console.log("Area of rectangle is " + area)
console.log("Area of triangle " + (0.5 * length * width))

//factorial of a number


let num = 11;
let fact = 1;
for (let i = 1; i <= num; i++) {
    fact = fact * i;
}
console.log("Factorial of " + num + " is " + fact)

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if(b === 0){
        return "Error : Division by zero is not allowed";
    }
    return a / b;
}
console.log(multiply(10, 100));
console.log(divide(10,2));

//compound interest

function compoundInterest(P, R, T) {
    let A = P * (Math.pow((1 + R / 100), T));
    let CI = A - P;
    return CI;
}

console.log("Compound Interest is " + compoundInterest(10000, 10, 2));

//calculator

let sum = (a, b) => a + b;
let difference = (a, b) => a - b;
let product = (a, b) => a * b;
let quotient = (a, b) => {
    if(b === 0){
        return "Error : Division by zero is not allowed";
    }
    return a / b;
};
console.log("Sum is " + sum(10, 20));
console.log("Difference is " + difference(10, 20));
console.log("Product is " + product(10, 20));
console.log("Quotient is " + quotient(10, 2));

// //Compound interest 
// let input1 = prompt("Enter first number: ");
// console.log(input1);

//if conditions

age = 21;
if (age >= 18) {
    console.log("You are eligible to drive");
}else {
    console.log("You are not eligible to drive");
}

//calculator using if conditions
// let num1 = prompt("Enter first number: ");
// let num2 = prompt("Enter second number: ");
// let operator = prompt("Enter operator (+, -, *, /): ");
num1 = Number(11);
num2 = Number(11);
operator = "+";
let result;
if (operator === "+") {
    result = num1 + num2;
}
else if (operator === "-") {    
    result = num1 - num2;
}
else if (operator === "*") {
    result = num1 * num2;
}
else if (operator === "/") {
    if(num2 === 0){
        result = "Error : Division by zero is not allowed";
    }else{
        result = num1 / num2;
    }
}
else {
    result = "Invalid operator";
}
console.log("Result is " + result);

//gradeing system usinf if, else if, else
let marks = 88;
if (marks >= 90) {
    console.log("Grade A");
}else if (marks >= 80) {
    console.log("Grade B"); 
}else if (marks >= 70) {
    console.log("Grade C");
}
else if (marks >= 60) {
    console.log("Grade D"); 
}
else {
    console.log("Grade F");
}

//a person is travelling from a to b at a speed of 30kmph speed will be doubled every 10min calculate the distance from a to b if the person travelled for 96min with a max speed of 120
let speed = 30; // initial speed in km/h
// let time = 96; // total time in minutes
let distance = 0; // total distance in km
// let maxSpeed = 120; // maximum speed in km/h

for (let i = 10; i <= 90; i += 10) {
    distance = distance + speed/6; // distance = distance + speed * (10/60)
    if (speed <120) {
        speed *= 2; 
    }
    
}
distance = distance + speed/10; 
console.log(distance);

//b = 30 for 4km for the next 5km the price is 10 for the next 10km price is 15 if the km are more than that the price will be 20 user travelled 19.5km what will be the entire price
let distanceTravelled = 19.5; 
let totalPrice = 0;
if (distanceTravelled <= 4) {
    totalPrice = distanceTravelled * 5;
}
else if (distanceTravelled <= 14) {
    totalPrice = (4 * 5) + ((distanceTravelled - 4) * 5);
}
else if (distanceTravelled <= 29) {
    totalPrice = (4 * 5) + (5 * 5) + ((distanceTravelled - 14) * 10);
}
else {
    totalPrice = (4 * 5) + (5 * 5) + (10 * 10) + ((distanceTravelled - 29) * 20);
}
console.log("Total price is " + totalPrice);