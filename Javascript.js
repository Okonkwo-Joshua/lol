// Intro to Javascript: Variables & Data Types

// Variables
// Data types


// A variable is a name assigned to any piece of data.
// A variable can be created using the var, let, or const keywords.

// In older versions of Javascript, var was how we created variables.
var name = "Michael";
var greeting = "Good morning everyone."

console.log(name)
console.log(greeting)

// In newer versions, we have the let and const keywords
// let age = 18
// console.log(age)
// age = 21
// console.log(age)

// const keyword

const topic = "frontend web development"
console.log(topic)
// topic = "backend web development"

// Naming conventions
// Variables can contain letters, numbers, underscores, or dollar signs.
// They must begin with a letter, underscore, or dollar sign.
// They are case sensitive.

// firstname and firstName are two different things as far as Javascript is concerned
// name and Name are two different things

// Camel case naming convention

let timesButtonWasClicked = 8;
let isHeOldEnoughToDrink = true

// let button was clicked = 9;
let firstName = "Olabode"
console.log(firstName)

// Data Types
// This refers to what kind of data you can store in a variable
// And this falls into two categories: Primitive and Non-primitive

// Under primitive, there are five of them
// String, number, boolean, null, undefined

// Under non-primitive, there are (at least) three of them
// Arrays, objects, and functions

// 1. String
// A string data type contains alphanumeric characters and punctuations. And it is enclosed in a quotation.

let organisation = "Digital Fortress 2373474 ><?><<><>." // string data type
let greetings = "Hello. I am everyone's teacher"


// Concatanation and String Literals (aka Template Literals)

let subject1 = "Python Beginners";
let subject2 = "Beginner Javascript"

// Concatenation
console.log("My name is " + name + " and I registered for " + subject1 + " and " + subject2 + ".")

// String/Template Literals
//  backticks ``
console.log(`My name is ${name} and I registered for ${subject1} and ${subject2}.`)

// 2. Number
// This consists of numeric characters

let ratings = 13; // number
let otherRatings = "13" //string

let michaelBankAccount = 10000
let transfer = 300

let balance = michaelBankAccount + transfer;
console.log(balance);


// 3. Boolean
// This consists of true or false values

let isHeBrilliant = true;

// 4. Null
// This is an intentional empty variable.

let otherNumber = null;
console.log(otherNumber)

// 5. Undefined
// This is an unintentional empty variable.

let lastName;
console.log(lastName)


// Non-primitive data types

// 6. Arrays
// An array is a collection of values in one variable separated by a comma

// const name = "Peter"
const names = ["Peter", "Michael", "John", "Matthew"]
const ages = [34, 12, 89, 23, 14]

console.log(names);

// One thing to know about arrays is that they are zero-indexed. They start counting from 0
console.log(names[2])

// 7. Objects
// An object is a collection of key-value pairs
const person = {
    firstName: "Jane",
    lastName: "Doe",
    age: 34,
    isMarried: false
}
console.log(person.lastName)


// 8. Functions
// A function is a reusable block of code that performs a specific task

function sayHello() {
    console.log("Hello everyone. How are you doing?")
}

sayHello();

// Arguments/Parameters
// These are values the function depends on to execute.

function sayHelloToOnePerson(name) {
    console.log(`Hello ${name}. How are you doing?`)
}

// sayHelloToOnePerson("John")

let sum = 21

function addTwoNumbers(num1, num2) {
    let sum = num1 + num2;
    console.log(`The sum of ${num1} and ${num2} is ${sum}.`)
}

addTwoNumbers(4, 9)
// addTwoNumbers(999, 324)

// Write a function that takes in 4 arguments
// Add the first two
// Add the last two
// Find the product of the two sums
// Console log it


// CONDITIONALS
// A conditional is a piece of code that is dependent on a (or set of) condition(s) to run.

// There are several types of conditionals

// 1. if statements
// 2. loops
// 3. switch statement

// etc....

// IF STATEMENTS

// Operators

// != = NOT
// || = OR
// && = AND

let age = 18

if (age <= 18) {
    console.log("User is a minor")
} else if (age > 18 && age < 21) {
    console.log("User is an adult but still in minor according to US laws.")
} else if (age >=21 ) {
    console.log("User is not a minor")
} else {
    console.log("Invalid number")
}

// Classwork:

// Create a temperature variable.
// If temperature is less than 20, console "It is cold"
// If temp is between 20 and 32, console "It is warm"
// If temp is greater than 32, console "It is hot"
// Write an else statement to fall back to that says "Invalid temperature."