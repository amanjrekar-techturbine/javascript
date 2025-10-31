let screen = document.querySelector("#screen")
let score = document.querySelector("#score div")

let draw = 0
let win = 0
let lose = 0

function updateScore(){
    score.querySelector("#win_score").textContent = `Win : ${win}`
    score.querySelector("#lose_score").textContent = `Lose : ${lose}`
    score.querySelector("#draw_score").textContent = `Draw : ${draw}`
}

updateScore()

function generateRandom(){
    let num = Math.floor(Math.random() * 3)

    let emoji;

    switch(num){
        case 0:
            emoji = "🐍"
            break
        case 1:
            emoji = "💦"
            break
        case 2:
            emoji = "🔫"
            break
    }

    return emoji
}

let buttons = document.querySelectorAll(".buttons button")
Array.from(buttons).forEach((x)=>{
    x.addEventListener("click", (e)=>{
        let computer_emoji = generateRandom()
        let user_emoji = e.target.textContent

        if(computer_emoji==user_emoji){
            screen.innerHTML = `<h2 id="result" class="bg-gray">😛 Oops! Draw 😛</h2><h1 id="computer_choice">${computer_emoji}</h1>`
            draw += 1
        }else if((computer_emoji=="🐍" && user_emoji=="🔫") || (computer_emoji=="💦" && user_emoji=="🐍") || (computer_emoji=="🔫" && user_emoji=="💦")){
            screen.innerHTML = `<h2 id="result" class="bg-green">🥳 Congratulations! You Win 🥳</h2><h1 id="computer_choice">${computer_emoji}</h1>`
            win += 1
        }else{
            screen.innerHTML = `<h2 id="result" class="bg-red">😂 Oops! You Lose 😂</h2><h1 id="computer_choice">${computer_emoji}</h1>`
            lose += 1
        }

        updateScore()

        // console.log("Computer Emoji : " + computer_emoji + " || User Emoji : " + user_emoji)
        
    })
})