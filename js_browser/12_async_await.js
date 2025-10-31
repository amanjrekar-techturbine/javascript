// Async - Await
// It is a special syntax to work with promises in a more comfortable fashion.

// Async :
// The async keyword is used to declare a function asynchronous.
// An async function always returns promise.

// 🎈 Example 1 : async

// async function p1() {
//     return 31           // This will return as Promise.resolved(31)
// }

// Await :
// the 'await' makes the javascript wait until the promise is settled and returns a result
// Works only inside async functions

// 🎈 Example 2 : await

// async function f() {
//     let p1 = new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             resolve(54)
//         }, 3000)
//     })

//     let p2 = new Promise((resolve, reject)=>{    
//         setTimeout(()=>{                            // p1 and p2 are both created immediately, and both timers start running in parallel.
//             resolve(89)
//         }, 3000)
//     })

//     console.log("fetching")

//     let p1_val = await p1 // This will wait until promise is settled
//     console.log(p1_val)
//     let p2_val = await p2  // This will wait until promise is settled
//     console.log(p2_val)

//     console.log("finished")
// }

// f()

// 🎈 Example 3 : Error handling in async-await

// async function f(){
//     let response = await fetch("https:www.no-such-link.com")
// }

// f().catch((error) => {
//     console.log(error.message)
// })

