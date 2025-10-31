// Try-catch{}
// It allows us to handle error

// 🎈 Example 1 : Implementation

// try{

//     console.log("Hello World 1")

//     alert(123) // This will throw an error

//     console.log("Hello World 2")
// }catch(err){
//     console.log("An error occured")
// }

// 🎈 Example 2 : try-catch{} will not asyncronously

// ❌ This will not work

// try {
//   setTimeout(function() {
//     noSuchVariable; // script will die here
//   }, 1000);

//   console.log("Inside try block")
// } catch (err) {
//   console.log("An error occured")
// }

// console.log("Outside try block")

// // ✅ This will work 

// setTimeout(function () {
//     try {
//         noSuchVariable; // script will die here
//     } catch (err) {
//         console.log("An error occured")
//     }
// }, 2000);

// //✅ Error Properties :

// setTimeout(function () {
//     try {
//         noSuchVariable; // script will die here
//     } catch (err) {
//         console.log(err.name)
//         console.log(err.message)
//         console.log(err.stack)
//         console.log(err)
//     }
// }, 2000);

// ✅ "Throw" operator
// The throw operator generates an error.
// JavaScript has many built-in constructors for errors: Error, SyntaxError, ReferenceError, TypeError and others.

// 🎈 Example 3 : To throw custom error

// try{

//     let str = '{"bad" : "boy"}'
//     let str_parsed = JSON.parse(str)

//     if(!str_parsed.name){
//         throw new Error("'name' property is undefined")
//     }

//     console.log(str_parsed.name)
// }catch(err){
//     console.log(err)
// }

// 🎈 Example 4 : 'instance' operator
// It is used to check if the object is of specific constructor


// let json = '{ "age: 30 }';
// try {

//   console.log(user)
//   console.log(JSON.parse(json))
// } catch (err) {
//     if(err instanceof SyntaxError){
//         console.log("JSON Error: " + err);
//     }else{
//         throw err // concept of rethrowing error, if error is thrown in catch block, it doesnt know how to handle it
//     }
// }

// 🎈 Example 4 : finally block
// finally block always runs irrespective to the try or catch

// try {
//     console.log("This is try block")
//     throw new Error("This is an error")
// } catch (err) {
//     console.log(err.message)
// } finally {
//     console.log("This is finally block")
// }

// 🎈 Example 5 : We can avoid catch or finally but anyone of them should be present

// try{
//     console.log("Hello World")
//     throw new Error("This is an eror")
// }finally{
//     console.log("This is finally block")
// }

// 🎈 Example 6 : We can avoid error object

// try{
//     console.log("Hello World")
//     throw new Error("This is an eror")
// }catch{
//     console.log("This is catch block without error object")
// }