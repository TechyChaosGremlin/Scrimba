//Card Sum
let deck = []
let suits = ["S", "H", "C", "D"]; // Spades, Hearts, Clubs, Diamonds
let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

let sum = 0
let cards = []
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")

let player = {
    name: "Megan",
    chips: 500
}

let currentBet = 0
let playerEl = document.getElementById("player-el")
let betEl = document.getElementById("bet-el")
playerEl.textContent = player.name + ": $" + player.chips
updateBetEl()

//Start Game
function startGame() {
    if (currentBet === 0) {
        alert("Please place a bet first")
        return
    }

    isAlive = true
    hasBlackJack = false
    cards = []
    sum = 0

    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard.value + secondCard.value
    renderGame()
}

//Draw Card
for (let suit of suits) {
  for (let value of values) {
    // Determine Blackjack value
    let cardValue = parseInt(value);
    if (["J", "Q", "K"].includes(value)) cardValue = 10;
    if (value === "A") cardValue = 11;

    deck.push({
      name: `${value}${suit}`,
      value: cardValue,
      image: `playingcards/PNG-cards-1.3/${value}${suit}.png`
    });
  }
}

//Render Game
function renderGame() {
    cardsEl.innerHTML = " "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.innerHTML += `<img src="${cards[i].image}" alt="${cards[i].name}" style="height: 70px; margin: 2px;">`
    }
    sumEl.textContent = "Sum: " + sum
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
        player.chips += currentBet * 2
        currentBet = 0
        updatePlayerEl()
    } else {
        message = "You're out of the game!"
        isAlive = false
        player.chips -= currentBet
        currentBet = 0
        updatePlayerEl()
    }  

    messageEl.textContent = message
}

//New Card
function newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        sum += card.value
        cards.push(card)
        renderGame()
    }
}

//Get Random Card
function getRandomCard() {
    return deck[Math.floor(Math.random() * deck.length)]
}

//Bet Functions
function bet10() {
    if (player.chips >= 10 && currentBet === 0) {
        currentBet = 10
        updatePlayerEl()
    }
}

function bet25() {
    if (player.chips >= 25 && currentBet === 0) {
        currentBet = 25
        updatePlayerEl()
    }
}

function updatePlayerEl() {
    playerEl.textContent = player.name + ": $" + player.chips;
    updateBetEl();
}

function updateBetEl() {
    betEl.textContent = "Current Bet: $" + currentBet;
}