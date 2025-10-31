// Local Storage
// It is an object which is not send to browser with each request.

// TO add/update
localStorage.setItem("name", "Ankit")

console.log(localStorage.getItem("name")) // Returns null if absent

localStorage.removeItem("name") // Removes Item

// Clear all storage
localStorage.clear();