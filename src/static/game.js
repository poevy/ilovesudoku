const board = document.getElementById('sudoku-board');
const N = 49;
const totalCells = N * N;
const fragment = document.createDocumentFragment();

for (let i = 0; i < totalCells; i++) {
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 2; 
    input.className = 'cell';

    if (Math.random() < 0.15) {
        input.value = (i % N) + 1;
        input.readOnly = true;
        input.classList.add('prefilled');
    }

    fragment.appendChild(input);
}

board.appendChild(fragment);

document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const allCells = document.querySelectorAll('.cell');
            let boardData = [];
            
            for (let cell of allCells) {
                boardData.push(parseInt(cell.value) || 0);
            }
            
            verifyWithAPI(boardData);
        });
    }
});

function verifyWithAPI(boardData) {
    const payload = {
        win: false,
        template: Math.floor(Math.random() * 5),
        board: boardData
    };

    fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        } else if (response.status === 400) {
            return response.json().then(data => { throw new Error(data.message) });
        } else {
            throw new Error('Verification failed');
        }
    })
    .then(data => {
        const modal = document.getElementById('winModal');
        const notePanel = document.getElementById('notePanel');
        notePanel.innerText = data.message;
        modal.classList.add('show');
        document.querySelectorAll('.cell').forEach(c => c.readOnly = true);

        modal.onclick = () => modal.classList.remove('show');
    })
    .catch(error => {
        const msgElement = document.getElementById('message');
        msgElement.innerText = error.message; 
        msgElement.style.color = "#d9534f";
    });
}