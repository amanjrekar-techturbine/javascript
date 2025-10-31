async function getWeather() {
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                title : "User Info",
                body : "Lorem Epsum...",
                userId : 103
            })
        });

        let data = await response.json();

        return data
    }catch(error){
        console.log(error.message)
        return null
    }
    
}

async function displayWeather() {
    let data = await getWeather()
    console.log(data)
}

displayWeather()