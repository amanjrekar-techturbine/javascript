// JSON
// It converts any complex object to string format 
// JSON.stringify to convert objects into JSON.
// JSON.parse to convert JSON back into an object.

// 🎈 Example 1 : JSON.stringify() example

// let student = {
//   name: 'John',
//   age: 30,
//   isAdmin: false,
//   courses: ['html', 'css', 'js'],
//   spouse: null
// };

// let num = 123

// let student_json = JSON.stringify(num)


// console.log(student_json)
// console.log(typeof student_json)

// 🎈 Example 2 : Limitations

// let user = {
//     greet(){
//         console.log("Hello World")
//     },
//     subject : undefined,
//     subject2 : null,

// }

// console.log(JSON.stringify(user)) // Functions and undefined values are ignored

// 🎈 Example 3 : JSON.parse() example

// let arr = [1, 2, 3, 4]

// let arr_json = JSON.stringify(arr)

// console.log(typeof arr_json, arr_json)

// let arr_parse = JSON.parse(arr_json)

// console.log(typeof arr_parse, arr_parse)

// 🎈 Task 1 : 

// let user = {
//   name: "John Smith",
//   age: 35
// };

// let user_json = JSON.stringify(user)

// let user_parsed = JSON.parse(user_json)

// console.log(typeof user_parsed, user_parsed)
