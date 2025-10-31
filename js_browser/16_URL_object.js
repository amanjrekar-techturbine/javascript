// URL objects
// The built-in URL class provides a convenient interface for creating and parsing URLs.
// The URL object immediately allows us to access its components, so it’s a nice way to parse the url

// 🎈 Syntax :
// let url = new URL('https://javascript.info/profile/admin?pageSize=2&pageNo=5');

// console.log(url.protocol);  // https:
// console.log(url.host);     // javascript.info
// console.log(url.pathname); // /profile/admin
// console.log(url.search); 

// 🎈 Example 1 : SearchParams “?…”

// let url = new URL('https://javascript.info/profile/admin?pageSize=2&pageNo=5');

// url.searchParams.append("id", 3)        // add the parameter by name
// url.searchParams.delete("pageSize")     // remove the parameter by name
// // url.searchParams.getAll(pageNo)        // – get all parameters with the same name (that’s possible, e.g. ?user=John&user=Pete),
// // url.searchParams.has(pageNo)           // – check for the existence of the parameter by name,
// // url.searchParams.set(pageNo, 10)    // – set/replace the parameter,
// // url.searchParams.sort()              // – sort parameters by name, rarely needed

// console.log(url.href)

// 🎈 Example 2 : Encoding
// URLs can only contain certain characters.

// let url = new URL('https://example.com/поиск');
// url.searchParams.set('q', 'Привет мир');

// console.log(url.toString());

// 🎈 Example 3 : encodeURI()
// If you're building URLs with strings, you need to encode manually

// let urlStr = "https://example.com/поиск/Hello World"

// let urlEncoded = encodeURI(urlStr)

// console.log(urlEncoded)

// 🎈 Example 4 : encodeURIComponent()
// for encoding components only

// let search = encodeURIComponent('rock & roll');

// let url = `https://google.com/search?q=${search}`;



console.log(url);



