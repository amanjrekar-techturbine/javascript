// Iterables
// Iterables are the objects that can be iterated by constructs like for-of, ...Spread, etc
// Built-in Iterables :
// 1. Array
// 2. String
// 3. Map
// 4. Set
// 5. DOM NodeList, etc
// Iterables vs Array-likes :
// Iterables are the objects that implements Symbol.iterator method
// Array-likes are the objects that have indexes and length, so they look like arrays

// 🎈Example 1 : Creating iterator explicitly for regular object

// let range = {
//   from: 1,
//   to: 5,
//   [Symbol.iterator]: function () {
//     return {
//       current: this.from,
//       last: this.to,

//       next() {
//         if (this.current <= this.last) {
//           return { done: false, value: this.current++ }
//         } else {
//           return { done: true }
//         }
//       }
//     }
//   }
// }


// for (let num of range) {
//   console.log("For-of : " + num);
// }

// 🎈Example 2 : String are also itelables becoz it internally contains Symbol.iterator method
// let name = "Ankit Manjrekar";

// for(let x of name){
//   console.log(x)
// }

// 🎈Example 3 : Calling an iterator explicitly for string

// let str = "Ankit Manjrekar"

// let iterator = str[Symbol.iterator]() // This method returns iterator object

// while(true){
//   let result = iterator.next()

//   if(result.done){break}

//   console.log(result.value)
// }

// 🎈Example 4 : Array-like object
// let names = {
//   0: "Ankit",
//   1: "Sahil",
//   2: "Rahul",
//   length: 3
// }

// console.log(names[2])

// *********** Array.from() **************
// It is a universal method which takes iterables and arrayLikes and makes a real array from it

// 🎈Example 5 : Conversion of array-like to array

// let names = {
//   0: "Ankit",
//   1: "Sahil",
//   2: "Rahul",
//   length: 3
// }

// let arr = Array.from(names)
// console.log(arr)

// arr.pop()
// console.log(arr)

// arr.unshift("Yash")
// console.log(arr)

// 🎈Example 6 : If regular object(or non-arrayLikes) are passed to Array.from()

// let user = {
//   name : "Ankit",
//   age : 23,
//   isMarried : false
// }

// let userArr = Array.from(user) //  Will return empty array([]) 
// console.log(userArr) 


// 🎈Example 7 : The second Optional argument : calls map function for each element before adding it to array
// let arrayLike = {
//   4: 5,
//   2: 7,
//   3: 6,
//   1: 8,
//   0: 9,
//   length : 5
// }

// let arr = Array.from(arrayLike, (x)=>{return x ** 2}) // Will return array with square of each element

// console.log(arr)

// 🎈Example 8 : creating array from string

// let str = "Ankit Manjrekar"

// let strArr = Array.from(str)

// console.log(strArr)
