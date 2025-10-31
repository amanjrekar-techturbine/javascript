// WebSocket
// A WebSocket is a persistent (long-lived) connection between the browser and the server where data flows both ways instantly
// no need to constantly send HTTP requests like in fetch().
// ‼️ Note : It is an brower API, so it will work only on browser

// Syntax : 

// let socket = new WebSocket("ws://javascript.info")

// ws://	Unencrypted WebSocket	        ❌ Use only on local/dev networks
// wss://	WebSocket over TLS (secure)	    ✅ Always use this in production

// 🎈 Example 1 : Implementation

// let socket = new WebSocket("wss://javascript.info/article/websocket/demo/hello");

//     socket.onopen = function (e) {                  // onopen : connection established
//         console.log("Connection Established")
//         socket.send("My name is John");             // send : Sends message to server
//     }

//     socket.onmessage = function (e) {
//         console.log("Data Received From Server : " + e.data)
//     }

//     socket.onclose = (event) => {
//         console.log("Connection closed", event);
//     };

//     socket.onerror = (error) => {
//         console.error("WebSocket error:", error);
//     };

//     console.log(socket.readyState) // To check the state of the socket
//  0 – “CONNECTING”: the connection has not yet been established,
//  1 – “OPEN”: communicating,
//  2 – “CLOSING”: the connection is closing,
//  3 – “CLOSED”: the connection is closed.

