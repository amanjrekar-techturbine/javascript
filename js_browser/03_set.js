// Set
// It only allows unique elements

// To create set
// let set = new Set()


// To add values
// set.add("Ankit")
// set.add(12)
// set.add(12)

// To delete value
// set.delete(12) // returns true if value exists or else false

// returns true if value exists or else false
// console.log(set.has("Ankit"))

// Clear all values // Returns undefined
// set.clear() 

// Returns length of the set
// console.log(set.size)

// 🎈Example 1 : Test using duplicates values
// let user1 = {name : "Ankit"}
// let user2 = {name : "Sahil"}
// let user3 = {name : "Yash"}

// let set = new Set()
// set.add(user1)
// set.add(user2)
// set.add(user3)
// set.add(user1)
// set.add(user2)
// set.add(user3)

// console.log(set.size) 

// 🎈Example 2 : Iteration over set

// 1. Using for-of
// for(let x of set){
//     console.log(x);
// }

// // 2. Using forEach()
// set.forEach((val, valAgain, set)=>{
//     console.log(val, valAgain, set);
    
// })