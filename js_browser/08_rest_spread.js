// Rest Operator
// It is used to gather the remaning values into the array
// So yes, when ... appears on the left-hand side of an assignment it's the rest operator.
// ⭐️ Trick to remember to recognize rest/spread : if new variableName is used while assignment, it is rest operator or else spread

// 🎈 Example 1 : Implementation
// function addNumbers(a, b, c, ...rest){
//     console.log(a + b + c)
// }

// addNumbers(1,2,3,4,5,6)

// 🎈 Example 2 : Practice

// function addNumbers(...rest){
//     let result = 0

//     for(let x of rest){
//         result += x
//     }

//     console.log(result)
// }

// addNumbers(1)
// addNumbers(1, 2)
// addNumbers(1, 2, 3)

// 🎈 Example 3 : Practice

// function showNames(firstName, thirdName, ...extra){
//     console.log(firstName)
//     console.log(thirdName)
//     console.log(extra)
// }

// let names = []

// showNames("Ankit", "Bhuvan", "Cary", "Daksh", "Elvish")

// Spread Operator
// Used to "spread" or expand elements of an iterable

// 🎈 Example 4 : Spread Operator Implementation

// let arr = [1, 2, 3, 6, 8]

// console.log(Math.max(...arr))

// 🎈 Example 5 : Merge Multiple Arrays

// let arr1 = [1, 2, 3, 4]
// let arr2 = [5, 6, 7, 8]

// let merged_arr = [...arr1, ...arr2]

// console.log(merged_arr)

// 🎈 Example 6 : Spreading string

// let str = "Hello World"

// let str_split = [...str]

// console.log(str_split)

// 🎈 Example 7 : Copy the Object using spread

// let obj1 = {
//     name : "Ankit",
//     age : 23,
//     isMarried : false
// }

// let obj2 = { ...obj1 }

// console.log(obj1 == obj2)


