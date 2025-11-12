// // Intro to Javascript: Variables & Data Types

// // Variables
// // Data types


//  A variable is a name assigned to any piece of data.
//  A variable can be created using the var, let, or const keywords.

// // In older versions of Javascript, var was how we created variables.
// var name = "Michael";
// var greeting = "Good morning everyone."

// console.log(name)
// console.log(greeting)

//  In newer versions, we have the let and const keywords
//  let age = 18
//  console.log(age)
// age = 21
// console.log(age)

// const keyword

// const topic = "frontend web development"
// console.log(topic)
// // topic = "backend web development"

// // Naming conventions
// // Variables can contain letters, numbers, underscores, or dollar signs.
// // They must begin with a letter, underscore, or dollar sign.
// // They are case sensitive.

// // firstname and firstName are two different things as far as Javascript is concerned
// // name and Name are two different things

// // Camel case naming convention

// let timesButtonWasClicked = 8;
// let isHeOldEnoughToDrink = true

// // let button was clicked = 9;
// let firstName = "Olabode"
// console.log(firstName)

// // Data Types
// // This refers to what kind of data you can store in a variable
// // And this falls into two categories: Primitive and Non-primitive

// // Under primitive, there are five of them
// // String, number, boolean, null, undefined

// // Under non-primitive, there are (at least) three of them
// // Arrays, objects, and functions

// // 1. String
// // A string data type contains alphanumeric characters and punctuations. And it is enclosed in a quotation.

// let organisation = "Digital Fortress 2373474 ><?><<><>." // string data type
// let greetings = "Hello. I am everyone's teacher"


// // Concatanation and String Literals (aka Template Literals)

// let subject1 = "Python Beginners";
// let subject2 = "Beginner Javascript"

// // Concatenation
// console.log("My name is " + name + " and I registered for " + subject1 + " and " + subject2 + ".")

// // String/Template Literals
// //  backticks ``
// console.log(`My name is ${name} and I registered for ${subject1} and ${subject2}.`)

// // 2. Number
// // This consists of numeric characters

// let ratings = 13; // number
// let otherRatings = "13" //string

// let michaelBankAccount = 10000
// let transfer = 300

// let balance = michaelBankAccount + transfer;
// console.log(balance)

// const names = ["Peter", "micheal"]






// function trayPay() {
//      console.log("Jerry");
    
// }

// trayPay();
// trayPay();
// trayPay();
// trayPay();
// trayPay();


// function letsPlay(name) {
//    console.log(`Hello ${name}, How are you doing?`) 
// }
// letsPlay('best')

// function trest(no1, no2) {
//     let difference = no1 - no2;
//     console.log(`The difference of ${no1} and ${no2} is ${difference}.`)
// }
// trest(15,10)
// trest(200,169)


// function trust (no1, no2, no3, no4) {
//     let multiplication = (no1 + no2)  * (no3 + no4)
//     console.log(`The multiplication of ${no1 + no2} and ${no3 + no4} is ${multiplication}`)
// }

// trust(1,9,8,12)

// let age = 20

// if (age <= 18) {
//     console.log("User is a minor")
// } else{
//     console.log("User is not a minor")
// }


// let temperature = 20

// if (temperature < 20){
//      console.log("It is cold")
// }else if (temperature > 20 && temperature < 32){
//     console.log("It is warm")
// }
   

function greet(name){
    console.log ("Hello," + name +"!")
}

greet("Alice"); // Output: Hello, Alice!

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 








