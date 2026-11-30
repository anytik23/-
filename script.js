const cardText = document.getElementById('cardText');
const cardFrom = document.getElementById('cardFrom');
const cardTo = document.getElementById('cardTo');
const sendBtn = document.getElementById('sendBtn');
const themeSelect = document.getElementById('themeSelect');
const historyContainer = document.getElementById('historyContainer');

let history = JSON.parse(localStorage.getItem('myPostcards')) || [];

function checkInputs() {
    const isFilled = cardText.value.trim() !== '' && 
                     cardFrom.value.trim() !== '' && 
                     cardTo.value.trim() !== '';
    sendBtn.disabled = !isFilled;
}

cardText.addEventListener('input', checkInputs);
cardFrom.addEventListener('input', checkInputs);
cardTo.addEventListener('input', checkInputs);

function renderCard(cardData, index) {
    const card = document.createElement('div');
    card.className = `card ${cardData.theme}`;
    card.innerHTML = `
        <div class="card-text">${cardData.text}</div>
        <div class="card-to">Кому: ${cardData.to}</div>
        <div class="card-from">От кого: ${cardData.from}</div>
        <button class="delete-card-btn" title="Удалить">✖</button>
    `;

    const delBtn = card.querySelector('.delete-card-btn');
    delBtn.addEventListener('click', function() {
        history.splice(index, 1);
        localStorage.setItem('myPostcards', JSON.stringify(history));
        renderAllCards();
    });

    historyContainer.appendChild(card);
}

function renderAllCards() {
    historyContainer.innerHTML = '';
    history.forEach((cardData, index) => renderCard(cardData, index));
}

sendBtn.addEventListener('click', function() {
    const newCard = {
        text: cardText.value,
        from: cardFrom.value,
        to: cardTo.value,
        theme: themeSelect.value
    };

    history.push(newCard);
    localStorage.setItem('myPostcards', JSON.stringify(history));

    cardText.value = '';
    cardFrom.value = '';
    cardTo.value = '';
    checkInputs();

    renderAllCards();
});

renderAllCards();