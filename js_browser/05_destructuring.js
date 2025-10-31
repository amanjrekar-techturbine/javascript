// Destructuring
// Unpacking array or objects into bunch of variables
// Note that : for iterables(array, string, etc) we use [] on left and for regular object we use {} on left

// 🎈Example 1 : Implementation

// let names = ["Ankit", "Yash", "Sahil"]

// let [name1, name2, name3, name4] = names

// console.log(name1, name2, name3)
// console.log(name4) // This will return undefined as there is no 4th element in array

// 🎈Example 2 : Real-life example

// let str = "Ankit Anil Manjrekar"

// let [firstName, middleName, lastName] = str.split(" ")

// console.log("First Name : " + firstName)
// console.log("Middle Name : " + middleName)
// console.log("Last Name : " + lastName)

// 🎈Example 2 : Skipping Middle values

// let names = ["Ankit", "Yash", "Sahil", "Bhuvan"]

// let [firstVal, , ,forthVal] = names // Third and forth array elements are skipped

// console.log(firstVal)
// console.log(forthVal)

// 🎈Example 3 : Can works with any iterables

// // Using String

// let str = "Ankit"

// let [a, b, c] = str

// console.log(a) // A
// console.log(b) // n
// console.log(c) // k

// // Using Set

// let set = new Set()
// set.add(12)
// set.add(13)
// set.add(14)

// let [num1, num2, num3] = set

// console.log(num1)
// console.log(num2)
// console.log(num3)


// 🎈Example 4 : Assigning to collections

// let user = {};
// // [user.name, user.surname] =  ["Ankit", "Manjrekar"]
// [user.name, user.surname] =  "Ankit Manjrekar".split(" ")

// console.log(user)

// 🎈Example 5 : using destructing for iterating objects and Map object

// // Using regular object

// let user = {
//     name : "Ankit",
//     age : 23,
//     isMarried : false
// }

// for(let [key, value] of Object.entries(user)){
//     console.log(key + " = " + value)
// }

// // Using Map object

// let user = new Map();
// user.set("name", "John");
// user.set("age", "30");

// for(let [key, value] of user){
//     console.log(key + " = " + value)
// }

// 🎈Example 5 : To swap values

// let a = 10;
// let b = 20;

// [a, b] = [b, a]

// console.log(a)
// console.log(b)

// 🎈Example 6 : Using Rest Operator

// let names = ["Ankit", "Yash", "Sahil", "Bhuvan"]

// let [name1, name2, ...others] = names

// console.log(name1)
// console.log(name2)
// console.log(others)

// 🎈Example 7 : Default Values

// let names = ["Ankit", "Yash"]

// let [name1, name2, name3="Sahil"] = names

// console.log(name1)
// console.log(name2)
// console.log(name3) // Sahil

// 🎈Example 8 : Destructuring for regular objects

// let user = {
//     name : "Ankit",
//     age : 23,
//     isMarried : false
// }


// let {name, age, isMarried} = user // variables name should match with object properties

// console.log(name)
// console.log(age)
// console.log(isMarried)

// 🎈Example 9 : Changing variables names for object destructuring

// let user = {
//     name : "Ankit",
//     age : 23,
//     isMarried : false
// }

// let {name : name1, age : age1, isMarried : isMarried1} = user

// console.log(name1)
// console.log(age1)
// console.log(isMarried1)

// 🎈Example 10 : Default values for object destructuring

// let user = {
//     isMarried : false
// }

// let {name1 = "Sahil", age1 = 19, isMarried} = user

// console.log(name1)
// console.log(age1)
// console.log(isMarried)

// 🎈Example 11 : Rest operator with regular operator

// let user = {
//     firstName : "Ankit",
//     lastName : "Manjrekar",
//     age : 23,
//     isMarried : false
// }

// let {firstName, ...otherInfo} = user

// console.log(firstName)
// console.log(otherInfo)

// 🎈Example 12 : Duplicate the complex object using destructuring

// let options = {
//   sizes: {
//     width: 100,
//     height: 200
//   },
//   items: ["Cake", "Donut"],
//   extra: true
// };

// let {
//     sizes,
//     sizes : {
//         height,
//         width
//     },
//     items,
//     items : [item1, item2], 
//     extra,
//     title = "Options2"
// } = options


// console.log(sizes)
// console.log(height)
// console.log(width)
// console.log(items)
// console.log(item1)
// console.log(item2)
// console.log(extra)
// console.log(title)


// 🎈Example 13 : Destructuring with functions

// function showMenu({title = "Untitled", width = 200, height = 100, items = []}) {
//     console.log(title)
//     console.log(width)
//     console.log(height)
//     console.log(items)
// }

// let param = {
//     title : "Hello World",
//     items : ["item1", "item2"]
// }

// showMenu(param)

// 🎈 Task 1 : 

// let user = {
//   name: "John",
//   years: 30
// };

// let {name, years : age, isAdmin = false} = user

// console.log(name)
// console.log(age)
// console.log(isAdmin)

// 🎈 Task 2 : 

// let salaries = {
//   "John": 100,
//   "Pete": 300,
//   "Mary": 250,
//   "Ankit": 300,

// };

// function topSalary(salaries = {}){
//     if(Object.entries(salaries).length == 0){
//         return null;
//     }

//     let topUser = Object.entries(salaries)[0];

//     for(let pair of Object.entries(salaries)){
//         if(pair[1] >= topUser[1]){
//             topUser = pair
//         }
//     }

//     return topUser[0]
// }

// console.log(topSalary(salaries))