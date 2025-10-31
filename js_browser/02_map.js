// Map
// It is a collection of keyed data items.
// Similar to regular objects but main difference is map allows keys of any type.

// Creates a map
// let map = new Map()
// console.log(map)

// Stores data
// map.set(true, "Ankit Manjrekar")
// map.set(false, "Anil Manjrekar")
// map.set(123, "Anil Manjrekar")
// console.log(map)

// To get the value // undefined if key doesn’t exist in map.
// console.log(map.get(false))

// Checks if key is present, returns true/false
// console.log(map.has(false))

// Delete data, returns true if key existed otherwise false.
// map.delete(123)
// console.log(map)

// Clear all data
// map.clear()
// console.log(map)

// Gets length of map
// console.log(map.size)

// 🎈Example 1 : adding properties with different datatype key

// let map = new Map()

// map.set(1, "Hello world 1")
// map.set("1", "Hello world 2")

// console.log(map.get(1)) // Note that 1 and "1" are different in map
// console.log(map.get("1"))

// 🎈Example 2 : Treating map as regular Object

// let map = new Map()
// map[true] = "Ankit" // This will work but not allowed. It will store data in regular object map but not stored internally
// console.log(map["true"]) // THis will work
// console.log(map.get("true")) // This will not work bcoz map[true] is not stored using map.set()

// 🎈Example 3 : Objects can be also used as key in Map

// let user = {name : "Ankit"}
// let map = new Map()

// map.set(user, 123)
// console.log(map)
// console.log(map.get(user))

// 🎈Example 4 : Using Object as key in regular object

// let user1 = {name : "Ankit"}
// let user2 = {name : "Sahil"}

// let obj = {}
// obj[user1] = 123
// obj[user2] = 456

// console.log(obj["[object Object]"])

// ******** Iteration Over Map *********

// let recipeMap = new Map([
//   ['cucumber', 500],
//   ['tomatoes', 350],
//   ['onion', 50]
// ]);

// 1. recipeMap.keys() -> Returns key iterable
// for(let x of recipeMap.keys()){
//     console.log(x)
// }

// 2. recipeMap.values() -> Returns value iterable
// for(let x of recipeMap.values()){
//     console.log(x)
// }

// 3. recipeMap -> Returns key-value iterable, [ 'cucumber', 500 ]
// for(let x of recipeMap){ // Internally for-of uses recipeMap.entries()
//     console.log(x)
// }

// 4. Using forEach()
// recipeMap.forEach((value, key, map)=>{
//     console.log(key + " : " + value)
// })

// ****** Object.entries: Map from Object *********

// 🎈Example 5 : Passing elements during map creation

// let map = new Map([
//     [true, "Hello 1"],
//     ["1", "Hello 2"],
//     [1, "Hello 3"]
// ])

// console.log(map)

// 🎈Example 6 : Creating map from object

// let obj = {
//     name : "Ankit",
//     age : 23,
//     isMarried : false
// }
// console.log(obj)

// // Object.entries(obj) -> Returns array of key-value pair ob object ([ ["name","John"], ["age", 30] ])
// let map = new Map(Object.entries(obj));
// console.log(map)

// 🎈Example 7 : Creating object from map

// let map = new Map()
// map.set(true, "Hello 1")
// map.set("1", "Hello 2")
// map.set(2, "Hello 3")

// Object.fromEntries(map) -> Returns regular object
// let obj = Object.fromEntries(map)

// console.log(obj[1])

