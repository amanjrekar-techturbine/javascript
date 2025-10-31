function generateRandom(){
    return Math.floor(Math.random() * 100) + 1;
}

let randomNumber = generateRandom()
let guesses = 0

function checkInput(input) {
    return randomNumber == input
}

let submit_btn = document.querySelector("#button-wrapper button")
submit_btn.addEventListener('click', (e) => {
    e.preventDefault()
    

    document.querySelector("#output").innerHTML = ""

    let input = document.querySelector("#num")
    let inputVal = input.value

    if(inputVal == "" || inputVal < 0 || inputVal > 100){
        alert("Please enter a number between 0-100 ")
        input.value = ""
        return
    }

    guesses += 1

    let result = checkInput(inputVal)

    if(result) {
        let htmlTemp = `<h2 class='success'>🥳 Congratulations, Your guess is correct. 🥳</h2>
            <h3>The actual number is ${randomNumber}</h3>
            <h4>Guessed In : ${guesses} chances</h4>`

        document.querySelector("#output").insertAdjacentHTML("afterbegin", htmlTemp)

        guesses = 0
    }else if(randomNumber > inputVal) {
        let htmlTemp = `<h2 class='danger'>❌ Your Guess is wrong ❌</h2>
            <h3>The actual number is greater than ${inputVal}</h3>
            <h4>Chances Have : ${100-guesses}</h4>`

        document.querySelector("#output").insertAdjacentHTML("afterbegin", htmlTemp)
    }else if(randomNumber < inputVal) {
        let htmlTemp = `<h2 class='danger'>❌ Your Guess is wrong ❌</h2>
            <h3>The actual number is lower than ${inputVal}</h3>
            <h4>Chances Have : ${100-guesses}</h4>`

        document.querySelector("#output").insertAdjacentHTML("afterbegin", htmlTemp)
    }else{
        console.log("this is else")
    }

    input.value = ""
})