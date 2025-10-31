// ********* Datatypes **********
// Null
// Number
// String
// Symbol
// Boolean
// BigInt
// Undefined

// ***** Operators *****
// Arithmetic Operator
// Assignment Operator
// Comparison Operator
// Logical Operator
// AND(&&) returns first falsy value, or if all true, returns last value
// OR(||) Returns first thruthy value, if all false returns last value

// ******* Conditional Statements *******
// if
// if-else
// if-else-if
// Swtich-Case

// ***** Loops ******
// for
// while
// do-while
// for-in -> Can be used for any iterable objects
// for-of -> Can be used for objects

// ***** Functions ******

// *****String Methods*****
// name.length
// name.slice(1, 4)
// name.toUpperCase()
// name.toLowerCase()
// name.trim()
// name.concat("Hello World")
// name.replace("Ank", "Ijk")
// name.includes("Ank")
// name.startsWith()
// name.endsWith()
// console.log(name[0])

// ******* Arrays Methods *******
// arr.toString() -> Converts array to string
// arr.join("+") -> joins the elements with specified string // Output(String) : 1+2+3+4
// arr.pop() -> Removes last element from array. Overrides original aray
// arr.push(5) -> Adds new element at the end
// arr.shift() -> Removes element from the start
// arr.unshift(55) -> Adds elements at the start
// arr2.concat(arr) -> Concats multiple arrays
// arr.sort() -> Sorts the original array
// arr.reverse() -> Reverse the original array
// arr.splice(2, 3, 1021, 1022, 1023) -> Adds, Removes or replaces the elements from original array
// arr.forEach() -> Calls function for every array element
// arr.map() -> transforms the array according to user condition and returns new array
// arr.filter() -> if element passes user condition, it gets added in new filtered array
// arr.reduce() -> Returns single value

// ***** console methods *****
// console.log() -> Logs the output to the console
// console.error() -> Logs the error message to the console
// console.clear() -> Clears the console
// console.table() -> Logs the output in Tabular Format
// console.warn() -> Logs the warning in the console

// ********* alert, prompt, confirm *********
// alert() -> Used to invoke mini window for alert message
// prompt() -> Used to take user input as string, returns null if cancelled
// confirm() -> Takes confirmation from the user. Returns true/false

// ********** "this" keyword **********

// "this" in regular function method user = {name : ankit, function greet(){this.name}}
// "this" in regular function method refers to the object in which it is called( this.greet() === user.greet() )

// "this" in arrow function method user = { name : ankit, function greet(){ let sayHi = () => { this.name } } }
// the value of "this" in arrow function method is the value of "this" outside that arrow function
// So, the value of 'this' outside the arrow function is the object

// *********** Constructor Function **********
// Difference from regular function :
// 1. They are named with capital letter first.
// 2. They should be executed only with "new" operator.


// ******* Window Object **********
// It represents browser window. It is a global object. It internally contains DOM,BOM and js core

// ****** DOM *******
// Represents the page content as HTML

// ****** BOM *********
// Represents additional objects provided by browser.
// Alert, Propmt & Confirm are also a part of BOM

// ****** DOM manipulation ******
// Navigation
// document.body.firstChild -> To access first child element
// document.body.lastChild -> To access last child element
// document.body.childNodes || elem.children -> To access all child element. Returns nodelist
// Element.nextElementSibling -> To access next sibling 
// Element.previousElementSibling -> To access previous sibling 
// Element.parentElement -> To access parent element

// Searching the DOM
// document.getElementById("unique") -> Returns single element with specified id
// document.getElementsByClassName("common") -> Returns all elements with specified class. Returns HTMLCollection
// document.querySelectorAll(".common") -> Returns all elements depending upon id, class & tag. Returns NodeList
// document.querySelector(".common") -> Returns first element which matches the conditions.