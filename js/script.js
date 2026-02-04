const symbols = ['🍎', '🍌', '🍇', '🍓'];
let cards = [...symbols, ...symbols];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let canFlip = true;

const board = document.getElementById('board');
const moveDisplay = document.getElementById('move-count');
const resetBtn = document.getElementById('reset-btn');

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    board.innerHTML = '';
    shuffle(cards).forEach(symbol => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        
        card.innerHTML = `
            <div class="card-face card-front">${symbol}</div>
            <div class="card-face card-back"></div>
        `;
        
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (!canFlip || this.classList.contains('flipped') || flippedCards.includes(this)) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        moveDisplay.innerText = moves;
        checkMatch();
    }
}

function checkMatch() {
    canFlip = false;
    const [card1, card2] = flippedCards;

    if (card1.dataset.symbol === card2.dataset.symbol) {
        matchedPairs++;
        flippedCards = [];
        canFlip = true;
        if (matchedPairs === symbols.length) {
            setTimeout(() => alert(`Thắng rồi! Tổng số lượt: ${moves}`), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 1000);
    }
}

// 5. Reset game
resetBtn.addEventListener('click', () => {
    moves = 0;
    matchedPairs = 0;
    moveDisplay.innerText = '0';
    createBoard();
});

createBoard();