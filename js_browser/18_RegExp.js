// RegExp (short for Regular Expression)
// RegExp is pattern used to match character combination in String
// It is a pattern used to match strings of text—like checking if a string contains a number, finding email addresses, replacing certain words, etc.
// ⭐️ Regex are integrated with string methods.

// 🎈 Example 1 : using str.replace , Change all occurances

// let regex = /very/g                              // g : selects globally(OR all occurances)

// let str = "Harry is very very nice very boy"

// console.log(str.replace(regex, "VERY"))

// 🎈 Example 2 : returns an array of all matches

// let str = "We will, we will rock you";

// console.log( str.match(/z/ig) || [] )

// 🎈 Example 3 : Using Symbols

// let str = "I love HTML and CSS";

// console.log(str.replace(/HTML/i, "$& and JavaScript") ) // OUTPUT : I love HTML( and JavaScript) and CSS

// 🎈 Example 4 : using .test()

// let str = "I love JavaScript";

// let regex = /LOVE/i;

// console.log(regex.test(str)) // Returns true if there’s at least one match, otherwise, it returns false.

// 🎈 Example 5 : Returns array of words having matching characters

// let str = "Harry, Larry, Sorry, Orry, Marry"

// console.log(str.match(/.arry/g))

// 🎈 Example 6 : Character Classes
// /[abc]/      // Matches: "a", "b", or "c"
// /[0-9]/      // Matches any digit

// console.log("a9".match(/[a-z][0-9]/));

// 🎈 Example 7 : Anchors: ^ and $

// /^Hello/     // Matches "Hello" only if it’s at the beginning
// /!$/         // Matches "!" only at the end

// console.log(/^Hi/.test("Hi there"));  // true
// console.log(/end$/.test("the end"));  // true




