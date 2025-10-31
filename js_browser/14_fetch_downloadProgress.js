// Fetch: Download progress
// The fetch method allows to track download progress.
// Unlike response.text(), response.json() and other methods, response.body gives full control over the reading process, and we can count how much is consumed at any moment.

// 🎈 Example 1 : Implementation

async function getData() {
    let response = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits?per_page=100');

    let reader = response.body.getReader()

    // Get total length
    const contentLength = +response.headers.get('Content-Length');

    // Step 3: read the data
    let receivedLength = 0; // received that many bytes at the moment
    let chunks = [];

    while (true) {
        let { done, value } = await reader.read()

        if (done) {
            break
        }

        chunks.push(value);
        receivedLength += value.length;

        console.log(`Received ${receivedLength} of ${contentLength}`)
    }

    // Concatenate chunks into single Uint8Array
    let chunksAll = new Uint8Array(receivedLength); // (4.1)
    let position = 0;
    for (let chunk of chunks) {
        chunksAll.set(chunk, position); // (4.2)
        position += chunk.length;
    }

    // decode into a string
    let result = new TextDecoder("utf-8").decode(chunksAll);

    let commits = JSON.parse(result);
    console.log(commits[0].author.login);
}

getData()
