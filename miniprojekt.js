let dice = Math.floor(Math.random()*6)+1;

console.log(dice);

let playerName = ``; //spelarens namn
let round = 0; // poäng under omgående runda
let rounds = 0; // antal omgångar
let total = 0; // totala poängen

// hämtar element från HTML
const form = document.querySelector(`form`);
const info = document.querySelector(`#info`);
const diceEL = document.querySelector(`#dice`);
const roundsEL = document.querySelector(`#rounds`);
const roundEL = document.querySelector(`#round`);
const totalEL = document.querySelector(`#total`);
const nameInput = document.querySelector(`#nameInput`)

const startBtn = document.querySelector("#start")
const rollBtn = document.querySelector("#roll")
const freezeBtn = document.querySelector("#freeze")

//eventlistiner
form.addEventListener(`submit`, startGame);
rollBtn.addEventListener(`click`, rollDice);
freezeBtn.addEventListener(`click`, freezeGame)


// funktioner
function startGame(event){
    event.preventDefault(); // hindrar folmuräret från att skicka iväg
    playerName = nameInput.value;
    info.innerText = `välkommen  ${playerName}! Börja genom att kasta träningen`;
    nameInput.value = ``;

    rollBtn.disabled = false;
    freezeBtn.disabled = false;
    startBtn.disabled = true;

    if (playerName === ``) {
        nameInput.classList.add(`input-error`);
        return
    }
    nameInput.classList.remove(`input-error`)
}

function rollDice(event){
    event.preventDefault()
    dice = Math.floor(Math.random()*6)+1;
    diceEL.innerText = `Tärning: `  + dice;  // vsiar tärningens reultat på sidan
    if(dice === 1) {
        round = 0;
        rounds++
        info.innerText =  `ops du fick 1, där tog omgången slut`
    }
    else{
        round += dice;
        info.innerText = ``;
    }
roundEL.innerText = `omgångens Poäng `+ round;
roundsEL.innerText = `antal omgångar: ` + rounds;

}

function freezeGame(event){
    event.preventDefault();   // Hindrar formuläret från att skickas

    total += round                           // Lägger till omgångens poäng till totalen
    round = 0                                // Nollställer omgångens poäng
    rounds++                                 // Ökar antalet omgångar

    // Uppdaterar texten på sidan
    totalEL.innerText = "Total poäng: " + total
    roundEL.innerText = "Omgångens poäng: " + round
    roundsEL.innerText = "Antal omgångar: " + rounds
    

    // Om spelaren har 100 poäng eller mer → spelet är klart
    if (total >= 100) {
        info.innerText = `Grattis ` + playerName +`! du vann efter ` + rounds + ` omgångar!`
        rollBtn.disabled = true              // Stänger av knappen för att kasta
        freezeBtn.disabled = true            // Stänger av knappen för att frysa
    }
}




