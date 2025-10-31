// WeakMap
// The difference between map and weakmap is that key must be object not primitive
// We put the data to a WeakMap, using the object as the key, and when the object is garbage collected, that data will automatically disappear as well.
// Use Case :
// If we’re working with an object that “belongs” to another code, maybe even a third-party library, and would like to store some data associated with it, that should only exist while the object is alive – then WeakMap is exactly what’s needed.


// 🎈Example 1 : WeakMap Implementation
// let weakMap = new WeakMap()

// let user = {name : "Hello World"}

// weakMap.set(user, "...")
// // weakMap.set("name", "Ankit") // This will give an error

// console.log(weakMap.get(user))

// ******* 🎈WeakMap methods🎈 *******

// let weakMap = new WeakMap()

// let user1 = {name : "Ankit"}
// let user2 = {name : "Sahil"}

// // To Add element
// weakMap.set(user1, "Hello World 1")
// weakMap.set(user2, "Hello World 2")

// // To get element
// console.log(weakMap.get(user1))
// console.log(weakMap.get(user2))

// To delete element, Returns true if key present else false
// weakMap.delete(user1)

// // For deleted object, it will return undefined
// console.log(weakMap.get(user1)) 

// Returns true if key present else false
// console.log(weakMap.has(user1))

// 🎈Example 2 : We have code that keeps a visit count for users.
// let userVisitCount = new WeakMap();

// function countUser(user){
//     let count = userVisitCount.get(user) || 0
//     userVisitCount.set(user, count+1)
// }

// let user1 = {
//     name: "Ankit"
// }
// let user2 = {
//     name: "Sahil"
// }

// countUser(user1)
// countUser(user1)
// countUser(user1)
// countUser(user2)

// console.log(user1.name + " : " + userVisitCount.get(user1))
// console.log(user2.name + " : " + userVisitCount.get(user2))

// // In weakmap, if user gets deleted, the property also gets delete, the garbage collector also deletes the object
// // In map, if user gets deleted, the property remains, the garbage collector doesnot deletes the object
// user1 = null 


// ********** WeakSet *********
// It is similar to Set but accepts only object, not primitives
// Like Set, it supports add, has and delete, but not size, keys() and no iterations.
// In weakSet, if user is deleted, the element also gets removed from weakset as well
// In Set, if user is deleted, the element doesnot gets removed from weakset as well

// 🎈Example 3 : Implementation

// let user1 = {name : "Ankit"}
// let user2 = {name : "Sahil"}
// let user3 = {name : "Yash"}

// let weakSet = new Set()
// weakSet.add(user1)
// weakSet.add(user2)
// weakSet.add(user3)
// // weakSet.add("Helo") // This will not work

// console.log(weakSet.has(user1))

// user1 = null

// // This will return false
// console.log(weakSet.has(user1))


// 🎈Task 1 :

// let messages = [
//   {text: "Hello", from: "John"},
//   {text: "How goes?", from: "John"},
//   {text: "See you soon", from: "Alice"}
// ];

// let readMessages = new WeakSet();

// readMessages.add(messages[0]);
// readMessages.add(messages[1]);
// readMessages.add(messages[2]);

// console.log("Message : " + messages[0])

// messages.shift()

// 🎈Task 2 :
// let messages = [
//   {text: "Hello", from: "John"},
//   {text: "How goes?", from: "John"},
//   {text: "See you soon", from: "Alice"}
// ];

// let readMessages = new WeakMap()
// messages.forEach((x)=>{
//     readMessages.set(x, new Date())
// })

// console.log("Message : " + messages[0])
// messages.shift()

