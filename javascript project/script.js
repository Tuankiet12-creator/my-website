// 1. The list of items for the game
const rawCards = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇'];

// 2. Function to shuffle the cards randomly
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const cards = shuffle(rawCards);
const container = document.getElementById('game-container');

// Variables to keep track of the game
let flippedCards = []; 
let canClick = true; 

// 3. Create the card elements
cards.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.fruit = item; // Hide the fruit name here
    card.innerText = 'card';      // What the user sees first
    
    card.addEventListener('click', () => {
        // Stop if we can't click or the card is already flipped
        if (!canClick || card.classList.contains('flipped')) return;

        card.innerText = item;
        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    });
    
    container.appendChild(card);
});

// 4. Logic to check for a match
function checkMatch() {
    canClick = false;
    const [card1, card2] = flippedCards;

    if (card1.dataset.fruit === card2.dataset.fruit) {
        // It's a match!
        flippedCards = [];
        canClick = true;
    } else {
        // Not a match, flip back after 1 second
        setTimeout(() => {
            card1.innerText = 'card';
            card1.classList.remove('flipped');
            card2.innerText = 'card';
            card2.classList.remove('flipped');
            flippedCards = [];
            canClick = true;
        }, 100);
    }
}