//  Intro to Javascript: 
  // A variable is a name asssigned to a piece of data
  // A variable can be created using the var, let, or const keywords.

  //In older versions of javascript, var was how we created variables
  var name ="Olabode";
  var greeting ="Good morning everyone."

  console.log(name)
  console.log(greeting)
  
  // In newer versions of Javascript, we have Let and const keywords
  let age = 18
console.log(age)
age = 21
console.log(age)
 
// const keyword
const topic = "frontend web development"
console.log(topic)
// Naming Conventions
// Variable can contain letters, numbers, underscores or dollar signs.
// They begin with a letter, underscore
// They are case sensitive
// name and Name are two different things
// Camel case naming convention
// firstname and firstName are two different things as far a javascript is concerned
let isHeOldEnoughToDrink = true
console.log(isHeOldEnoughToDrink)

let canIGoOutToEat = true
console.log(canIGoOutToEat)

let subject = "computer science"
console.log(subject)

// Data Types
// This refers to what kind of data you can store in a variable
// And this falls into two categories: Primitive and non-primitive

// Under primitive there are five of them
// String, number, boolean, null, undefined

//Under non-primitve, there are (at least) three of them
// Arrays, objects, and functions

// 1.String
// A string data type contains alphanumeric characters with punctuations. And it is enclosed in a quotation.

let organisation = "Digital Fotress 232323 ><><?><" //string data type
let greetings = "Hello. I am everyone's teacher"
console.log(greetings)

// Concatenation and String Literals(aka Template Literals)

let subject1 = "Python Beginners";
let subject2 = "Beginner Javascript"

// Concatenation
console.log("My name is " + name + " and I registered for " + subject1 + " and " + subject2 + ".")

// String/Template Literals
// backticks
console.log(`My name is ${name} and I registered for ${subject1} and ${subject2}.`)
// 2. Number
// This consists of numeric characters
let ratings = 13; //number
let otherRatings = "13"//string

let michaelBankAccount = 10000
let transfer = 300

let balance = michaelBankAccount + transfer;
console.log(balance)

let name1 ="Nifemi"
let food1 = "bread"
let food2 = "egg"
console.log(`My friend is ${name1} and we are eating ${food1} and ${food2}.`)
console.log("My friend is " + name1 + " and we are eating " + food1 + " and " + food2 + ".")


