// Promises

// A Promise in JavaScript is a built-in object that represents the eventual completion (or failure) of an asynchronous operation and returns its resulting value.

// 🎈 Syntax :
// let promise = new Promise(function(resolve, reject) { 
//   // executor (the producing code, "singer") 
// });

// The promise object returned by the new Promise constructor has 2 internal properties:

// state — initially "pending", then changes to either "fulfilled" when resolve is called or "rejected" when reject is called.
// result — initially undefined, then changes to value when resolve(value) is called or error when reject(error) is called.

// 🎈 Executor : 
// The function passed to the new Promise is called executor, it runs automatically whne promise is created

// When the executor obtains the result, be it soon or late, doesn’t matter, it should call one of these callbacks:
// resolve(value) — if the job is finished successfully, with result value.
// reject(error) — if an error has occurred, error is the error object.

// 🎈 Example 1 : Resolve
// let promise = new Promise(function(resolve, reject){

//     setTimeout(function(){
//         resolve("Done")
//     }, 2000)
// })

// 🎈 Example 2 : Reject

// let promise = new Promise(function(resolve, reject){

//     setTimeout(function(){
//         reject(new Error("This is an error"), 2000)
//     }, 2000)
// })

// 🎈 Example 3 : Only one callback(resolve, reject) is returned 

// let promise = new Promise(function(resolve, reject){
//     resolve("This is resolve 1")

//     reject(new Error("This is an error")) // Ignored

//     resolve("This is resolve 2") // Ignored
// })

// 🎈 Example 4 : then() with resolve

// let promise = new Promise(function(resolve, reject){
//     resolve('This is a resolve')
// })

// promise.then(                                  // then() takes 2 function to handle resolve/reject
//     function(result){ console.log(result) },   // This function runs when promise is resolved
//     function(error){ console.log(error) }      // This function runs when promise is rejected
// )

// 🎈 Example 5 : then() with reject

// let promise = new Promise(function(resolve, reject){

//     reject(new Error("This is an error from object"))

//     resolve('This is a resolve') // this wont work
// })

// promise.then( 
//     function(result){ console.log(result) },
//     function(error){ console.log("Error from then() : " + error.message) } // ⭐️ this will work
// )

// 🎈 Example 6 : catch()
// To handle Reject(errors) in promise we use catch()

// let promise = new Promise(function(resolve, reject){
//     resolve("This is resolve")
//     reject("This is an error from object")
//     console.log("Hello World")
// })

// promise.then(function(result){
//     console.log("This is then()")
// }).catch(function(error){
//     console.log("Error from catch() : " + error)
// })

// console.log("Last 1")
// console.log("Last 2")
// console.log("Last 3")
// console.log("Last 4")

// ✅ Explanation :

// s1. Executor function runs immediately when new Promise() is created
// s2. resolve/reject is called, it marks the promise from pending to settled
// s3. Remaining synchronous code inside the executor continues to run (reject/resolve doesn't stop it)
// s4. Synchronous code outside the promise runs — it's part of the main call stack
// s5. Once the entire synchronous call stack is done, .then()/.catch()/.finally() are executed as microtasks

// 🎈 Example 7 : what then()/catch() returns?

// let promise = new Promise(function(resolve, reject){
//     resolve("THis is resolve")
// })

// promise.then((result)=>{
//     console.log("This is then() 1 : " + result)
// }).catch((value)=>{
//     console.log("This is catch : " + value) // catch always returns a new promise with resolve(undefined) unless the return is explicitely set
// }).then((result)=>{ 
//     This will also print bcoz .then()/.catch() alway return a new promise with resolve(undefined) unless the return is explicitely set
//     console.log("This is then() 2 : " + result)
// })

// 🎈 Example 8 : Using finally

// let promise = new Promise(function(resolve, reject){
//     reject("This is reject()")
// })

// promise.then((value)=>{
//     console.log("This is then() 1 : " + value)
// }).catch((value)=>{
//     console.log("This is catch() 1 : " + value) // this will run as the promise return reject()
// }).finally((value)=>{
//     // this will run bcoz it runs for both then/catch
//     // the value will be undefined bcoz finally doesnot accepts any arguments even if the previous promise 
//     // If finally returns anything it will get ignored until finally() throws an error it gets handled by the next handler
//     console.log("THis is finally : " + value) 
// }).then((value)=>{
//     // this will run bcoz finally() returns the promise(resolve/reject and value) of the previous
//     // In this case, the block before finally() is catch
//     // the catch() always returns promise with ( resolve(undefined) ) unless the return is explicitely set
//     
//     console.log("This is then() 2 : " + value) 
// })

// ✅ Different results for different scenerios in promises:
// 1. if no value passed to resolve/reject, the value in then/catch will be undefined
// 2. if reject() is called but no catch() is found, it will throw unhandledPromise error, as reject should be handled
// 3. If resolve() is called but no then(), it will not cause an error bcoz it is resolved
// 4. If there are multiple resolve/reject, only the first resolve/reject will work, after that others will be ignored

// 🎈 Example 9 : Handling async script

// let promise = new Promise((resolve, reject)=>{
//     setTimeout(function(){
//         resolve("Promise 1")
//     }, 2000)
// })

// promise.then((value)=>{
//     return new Promise((resolve, reject)=>{
//         console.log(value)
//         setTimeout(()=>{
//             resolve("Promise 2")
//         }, 2000)
//     })
// }).then((value)=>{
//     console.log(value)
// })

// 🎈 Example 10 : Promise Chaining

// let promise = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve(1)
//     }, 2000)
// })

// promise
//     .then((value)=>{
//         console.log(value)
//         return value + 2
//     })
//     .then((value) => {
//         console.log(value)
//         return value + 2
//     })
//     .then((value) => {
//         console.log(value)
//         return value + 2
//     })
//     .then((value) => {
//         console.log(value)
//         return value + 2
//     })

