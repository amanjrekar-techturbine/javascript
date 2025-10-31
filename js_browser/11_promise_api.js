// Promise API
// It is a set of built-in methods to work with asyncronous operations
// There are 6 static methods in the Promise class.
// 1. Promise.all()
// 2. Promise.allSettled()
// 3. Promise.race()
// 4. Promise.any()
// 5. Promise.resolve()
// 6. Promise.reject()

// 🎈 Example 1 : Promise.all([array of promises])
// Waits for all promises to fulfill, or rejects on first error
// Returns array of values
// only 1 argument which is array of promises is passed

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve({ name: "Alice" })
//     }, 1000)
// })

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve(12)
//     }, 2000)
// })

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve("Value 3")
//     }, 3000)
// })

// // Returns a new resolved promise. 
// // If any of the promises rejects, the entire Promise.all() immediately rejects with the first error encountered.
// // promise value is array of results of all promises ( result = [ promise1_value, promise2_value, promise3_value ] )

// let all_promises = Promise.all([p1, 12.55, p3]) //Any non-Promise value in the array is automatically wrapped with Promise.resolve(value).

// all_promises
//     .then((result)=>{
//         console.log(result)
//     })


// 🎈 Example 2 : If error occures in Promise.all()
// If any of the promises rejects, the entire Promise.all() immediately rejects with the first error encountered.

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p1"))
//         resolve({ name: "Alice" })
//     }, 1000)
// })

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p2"))
//         resolve(12)
//     }, 2000)
// })

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p3"))
//         resolve("Value 3")
//     }, 3000)
// })

// let all_promises = Promise.all([p1, p2, p3])

// all_promises
//     .then((result)=>{
//         console.log(result)
//     })
//     .catch((error) => {
//         console.log("In catch block : " + error.message) // Only the error from p1 will execute
//     })

// 🎈 Example 3 : Promise.allSettled([array of promises])
// Waits for all the promise to settle and returns their result as an array of objects(status and value)
// If any error occurs, we will still get the result in the then()

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p1"))
//         resolve({ name: "Alice" })
//     }, 1000)
// })

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p2"))
//         resolve(12)
//     }, 2000)
// })

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve("Value 3")
//     }, 3000)
// })

// let all_promises = Promise.allSettled([p1, p2, p3])

// all_promises
//     .then((result)=>{
//         console.log(result)
//     })
//     .catch((error) => {
//         console.log("In catch block : " + error.message) // Only the error from p1 will execute
//     })

// 🎈 Example 4 : Promise.race([array of promises])
// Waits for the first promise to settle and its result(value/error) becomes the output
// If error is first, the result will be error and it gets handled in catch()

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p1"))
//         resolve({ name: "Alice" })
//     }, 5000)
// })

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p2"))
//         resolve(12)
//     }, 2000)
// })

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve("Value 3")
//     }, 3000)
// })

// let first_value = Promise.race([p1, p2, p3])

// first_value
//     .then((value)=>{
//         console.log(value)
//     })
//     .catch((error) => {console.error(error.message)})

// 🎈 Example 5 : Promise.any([array of promises])
// Waits for the first promise to fulfill( & not reject )and its result becomes the outcome.
// Throws Aggregate error if all the promises are rejected.

// let p1 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p1"))
//         resolve({ name: "Alice" })
//     }, 5000)
// })

// let p2 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p2"))
//         resolve(12)
//     }, 2000)
// })

// let p3 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         reject(new Error("This is an error from p3"))
//         resolve("Value 3")
//     }, 3000)
// })

// let first_fulfilled_promise = Promise.any([p1, p2, p3])

// first_fulfilled_promise
//     .then((value)=>{
//         console.log(value)
//     })
//     .catch((error) => {console.error(error)})

// 🎈 Example 6 : Promise.resolve(value)
// Returns a resolved promise

// let resolved_promise = Promise.resolve(54)

// resolved_promise.then((val)=>{
//     console.log(val)
// }).catch((error)=>{
//     console.log(error)
// })

// 🎈 Example 7 : Promise.reject(value)
// Returns a rejected promise

// let rejected_promise = Promise.reject(new Error("This is an rejected promise"))

// rejected_promise.then((val)=>{
//     console.log(val)
// }).catch((error)=>{
//     console.log(error.message)
// })






