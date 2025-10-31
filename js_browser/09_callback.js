// CallBack Function
// A callback function is a function which is passed to another function as an argument

// 🎈 Example 1 :

// function loadscript(src, callback) {
//     let script = document.createElement("script")

//     script.src = src

//     script.onload = function () {
//         console.log("The script has been loaded.")
//         callback(null, src)
//     }

//     script.onerror = function () {
//         console.log("Error while script loading")
//         callback(new Error("Error"))
//     }

//     document.body.appendChild(script)

// }


// CallBack Hell
// loadscript("abchttps://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js", function greet(error, src) {
//     if (error) {
//         console.log(error)
//         return
//     }

//     loadscript("abchttps://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js", function greet(error, src) {
//         if (error) {
//             console.log(error)
//             return
//         }

//         loadscript("abchttps://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js", function greet(error, src) {
//             if (error) {
//                 console.log(error)
//                 return
//             }

//             loadscript("abchttps://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js", function greet(error, src) {
//                 if (error) {
//                     console.log(error)
//                     return
//                 }
//             })
//         })
//     })
// })

// 🎈 Example 2 :

// function asyn1(callback){
//     setTimeout(function(){
//         console.log("This is asyn1")
//         callback()
//     }, 2000)
// }

// function asyn2(call){
//     setTimeout(function(){
//         console.log("This is asyn2")
//         call() 
//     }, 2000)
// }

// function asyn3(callback){
//     setTimeout(function(){
//         console.log("This is asyn3")
//         callback()
//     }, 2000)
// }

// function async4(){
//     console.log("All Async are finished")
// }


// asyn1(function(){
//     asyn2(function(){
//         asyn3(function(){
//             async4()
//         })
//     })
// })

// ❌ Below will not work bcoz you are not passing callback as argument, you are straight forwardly calling it
// First, asyn3(async4) will execute
// Then async2 gets executed but asyn3 doesnot return anything, it will become asyn2(undefined)

// asyn1(
//     asyn2(
//         asyn3(
//             async4
//         )
//     )
// )

// 🎈 Example 3 : converting example2 to promise

// function asyn1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(function () {
//             console.log("This is asyn1")
//             resolve()
//         }, 2000)
//     })
// }

// function asyn2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(function () {
//             console.log("This is asyn2")
//             resolve()
//         }, 2000)
//     })
// }

// function asyn3() {
//     return new Promise((resolve, reject) => {
//         setTimeout(function () {
//             console.log("This is asyn3")
//             resolve()
//         }, 2000)
//     })

// }

// function async4() {
//     console.log("All Async are finished")
// }

// // ✅ Note that return is important

// asyn1()
// .then(()=>{return asyn2()})
// .then(()=>{return asyn3()})
// .then(()=>{return async4()})

