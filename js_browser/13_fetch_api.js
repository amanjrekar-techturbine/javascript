// Fetch API

// The Fetch-API is used to make HTTP requests

// Syntax :

// let promise = fetch(url)       // fetch(url, [options]) <- Without [options], a GET request is send. Returns promise with 'Response' object
// promise.then((response)=>{     // 'Response' object contains metadata about the response: status code, headers, etc.
//     return response.json()     // The Response object has a method .json() which reads and parses the body of the response as JSON.
// }).then((data)=>{              // response.json() returns a promise with object(actual data)
//     console.log(data)
// })

// 🎈 Example 1 : GET Request. Response Object properties.

let promise = fetch("https://goweather.xyz/weather/Ny") // fetch(url, [options]) <- Without [options], a GET request is send 
promise.then((response) => {
    console.log(response.status)
    console.log(response.ok)
    console.log(response.headers.get('date')) // response.headers is an instance of the Headers object,
    return response.json()                       // Reads the body and parse as JSON

}).then((data) => {
    console.log(data)
})

// 🎈 Example 2 : GET Request with response in text format

// let promise = fetch("https://goweather.xyz/weather/Ny") 
// promise.then((response) => {
//     return response.text()                       // To get the response text

// }).then((data) => {
//     console.log(data)
// })

// ‼️ Note : We can choose only one body-reading method.

// 🎈 Example 3 : POST Request
// To make POST request, we need to add fetch options as second parameter

// let options = {
//     method: 'POST',
//     body: JSON.stringify({
//         title : "Name",
//         body: 'Ankit',
//         userId: 1,
//     }),
//     headers: {
//         'Content-type': 'application/json; charset=UTF-8',
//     }
// }

// fetch('https://jsonplaceholder.typicode.com/posts', options)
//     .then((response) =>{
//         return response.json()
//     })
//     .then((data)=>{
//         console.log(data)
//     })

// 🎈 Example 4 : POST Request using Async-Await


// async function createTodo() {

//     let options = {
//         method: 'POST',
//         body: JSON.stringify({
//             title: "Name",
//             body: 'Ankit',
//             userId: 1,
//         }),
//         headers: {
//             'Content-type': 'application/json; charset=UTF-8',
//         }
//     }

//     let response_obj = await fetch('https://jsonplaceholder.typicode.com/posts', options);
//     let data = await response_obj.json()
//     return data
// }

// async function getTodo(){
//     let data = await createTodo()
//     console.log(data)
// }

// getTodo()

// 🎈 Example 5 : catch()

// let promise = fetch("https://goweather.xyz/weather/Ny")
// promise.then((response) => {
//     return response.json()
// }).then((data) => {
//     console.log(data)
// }).catch((error)=>{
//     console.log(error.message)
// })

// 🎈 Example 6 : Sending form data using FormData object
// It’s encoded and we dont need to add Content-Type: multipart/form-data.
// Using this method, we can also upload images and files

// async function submitForm(form) {
//     let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//         method: "POST",
//         body: new FormData(form)
//     });

//     let data = await response.json()
//     return data
// }

// ⭐️ FormData object methods
// let formdata = new FormData()       // creates new object of formdata
// formData.append(name, value)        // add a form field
// formData.delete(name)               // remove the field with the given name
// formData.get(name)                  // get the value of the field with the given name
// formData.has(name)                  // if there exists a field with the given name, returns true, otherwise false