// AbortController
// This is a built-in tool that lets you cancel (abort) a fetch or other async tasks.

// 🎈 Syntax :

// // 1. Create AbortController object
// let controller = new AbortController()

// // 2. Pass controller.signal to fetch()
// fetch('https://example.com', {
//     signal : controller.signal
// })

// // 3. Abort it when needed
// controller.abort();

// 🎈 Example 1 :

async function func() {
    let controller = new AbortController()

    setTimeout(() => {
        controller.abort(); // will throw error if fetch() is aborted
    }, 1000);


    try {

        let response = await fetch('https://goweather.xyz/weather/Ny', {
            signal: controller.signal
        });

        let data = await response.json()

        console.log(data)


    } catch (error) {
        if (error.name === 'AbortError') {    // If fetch() is aborted
            console.log('Fetch was aborted');
        }
    }
}

func()


